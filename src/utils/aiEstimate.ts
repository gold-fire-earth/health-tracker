import type { Recipe } from '../db/database';

export type EstimateConfidence = 'ai' | 'local-match' | 'local-fallback';

export interface EstimatedFoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servings: number;
  servingLabel: string;
  matchedRecipeId?: number;
  confidence: EstimateConfidence;
  note?: string;
}

export interface MealEstimateResult {
  items: EstimatedFoodItem[];
  source: 'ai' | 'local';
  note: string;
}

const AI_ENDPOINT_KEY = 'healthTrackerAiEstimateUrl';
const REQUEST_TIMEOUT_MS = 8000;

function readStorage(key: string): string | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  } catch {
    // localStorage 不可用时静默忽略，仅使用环境变量或默认值。
  }
}

export function getAiEstimateEndpoint(): string {
  const stored = readStorage(AI_ENDPOINT_KEY);
  if (stored !== null) return stored.trim();
  const env = (import.meta.env.VITE_AI_ESTIMATE_URL as string | undefined) ?? '';
  return env.trim();
}

export function setAiEstimateEndpoint(url: string): void {
  writeStorage(AI_ENDPOINT_KEY, url.trim());
}

const NUM = '(?:\\d+(?:\\.\\d+)?|半|[一二两三四五六七八九十]+)';
const UNIT =
  '(?:g|克|ml|毫升|份|碗|杯|个|片|瓶|盒|袋|根|只|勺|块|罐|包|条|枚|串|听)';

const QUANTITY_ONLY_RE = new RegExp(`^${NUM}\\s*(?:${UNIT})?$`, 'i');
const UNIT_ONLY_RE = new RegExp(`^(?:${UNIT})$`, 'i');
const PREFIX_UNIT_RE = new RegExp(`^(${NUM})\\s*(${UNIT})\\s*`, 'i');
const SUFFIX_UNIT_RE = new RegExp(`(${NUM})\\s*(${UNIT})$`, 'i');
const WEIGHT_RE = /(\d+(?:\.\d+)?)\s*(ml|毫升|g|克)/i;
const PREFIX_ASCII_NUM_RE = /^(\d+(?:\.\d+)?)\s*/;
const PREFIX_CN_NUM_RE = /^(半|[一二两三四五六七八九十]+)\s+(?=\S)/;

const CN_DIGITS: Record<string, number> = {
  一: 1,
  二: 2,
  两: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
};

function parseNumberText(text: string): number {
  if (text === '半') return 0.5;
  if (/^\d+(?:\.\d+)?$/.test(text)) return Number(text);
  if (text === '十') return 10;
  if (text.includes('十')) {
    const [tens, ones] = text.split('十');
    const tensValue = tens ? CN_DIGITS[tens] : 1;
    const onesValue = ones ? CN_DIGITS[ones] : 0;
    if (tensValue !== undefined && onesValue !== undefined) {
      return tensValue * 10 + onesValue;
    }
    return NaN;
  }
  if (text.length === 1 && CN_DIGITS[text] !== undefined) return CN_DIGITS[text];
  return NaN;
}

const round1 = (n: number) => Math.round(n * 10) / 10;
const round2 = (n: number) => Math.round(n * 100) / 100;

function splitMealText(text: string): string[] {
  // 中文顿号/逗号/加号/换行，以及「和/配/加」作为条目分隔符。
  const hardSegments = text.split(/[\n\r\t\u3001,，、+＋;；]|和|配|加/);
  const rawTokens: string[] = [];
  for (const segment of hardSegments) {
    segment
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((token) => rawTokens.push(token));
  }

  // 把被空格拆开的数量（如「200g 鸡胸肉」「一份 番茄炒蛋」「1.5 份 米饭」）重新拼接。
  const merged: string[] = [];
  let pending = '';
  for (const token of rawTokens) {
    if (QUANTITY_ONLY_RE.test(token) || UNIT_ONLY_RE.test(token)) {
      pending += token;
      continue;
    }
    if (pending) {
      merged.push(`${pending} ${token}`);
      pending = '';
    } else {
      merged.push(token);
    }
  }
  if (pending) {
    if (merged.length > 0) {
      merged[merged.length - 1] = `${merged[merged.length - 1]} ${pending}`;
    } else {
      merged.push(pending);
    }
  }
  return merged;
}

interface ParsedItemText {
  name: string;
  quantity: number;
  unit?: string;
  rawQuantity: string;
  explicitAmount?: number;
  explicitUnit?: 'g' | 'ml';
  sugarFactor: number;
}

function parseItemText(token: string): ParsedItemText {
  let working = token.trim();
  let sugarFactor = 1;

  if (/无糖/.test(working)) {
    sugarFactor = 0.75;
    working = working.replace(/无糖/g, '');
  } else if (/三分糖|少糖|微糖/.test(working)) {
    sugarFactor = 0.85;
    working = working.replace(/三分糖|少糖|微糖/g, '');
  }
  working = working.trim();

  let quantity = 1;
  let unit: string | undefined;
  let rawQuantity = '';
  let explicitAmount: number | undefined;
  let explicitUnit: 'g' | 'ml' | undefined;

  const weightMatch = working.match(WEIGHT_RE);
  if (weightMatch) {
    explicitAmount = Number(weightMatch[1]);
    explicitUnit = /ml|毫升/i.test(weightMatch[2]) ? 'ml' : 'g';
    rawQuantity = `${weightMatch[1]}${explicitUnit}`;
    working = working.replace(weightMatch[0], ' ').trim();
  } else {
    const prefixUnitMatch = working.match(PREFIX_UNIT_RE);
    if (prefixUnitMatch) {
      const parsed = parseNumberText(prefixUnitMatch[1]);
      quantity = Number.isFinite(parsed) ? parsed : 1;
      unit = prefixUnitMatch[2];
      rawQuantity = prefixUnitMatch[0].trim();
      working = working.slice(prefixUnitMatch[0].length).trim();
    } else {
      const prefixAsciiMatch = working.match(PREFIX_ASCII_NUM_RE);
      if (prefixAsciiMatch && working.length > prefixAsciiMatch[0].length) {
        quantity = Number(prefixAsciiMatch[1]) || 1;
        working = working.slice(prefixAsciiMatch[0].length).trim();
      } else {
        const prefixCnMatch = working.match(PREFIX_CN_NUM_RE);
        if (prefixCnMatch) {
          const parsed = parseNumberText(prefixCnMatch[1]);
          quantity = Number.isFinite(parsed) ? parsed : 1;
          working = working.slice(prefixCnMatch[0].length).trim();
        }
      }
    }

    if (!rawQuantity && !unit) {
      const suffixMatch = working.match(SUFFIX_UNIT_RE);
      if (suffixMatch && suffixMatch.index !== undefined && suffixMatch.index > 0) {
        const before = working.slice(0, suffixMatch.index).trim();
        if (before) {
          const parsed = parseNumberText(suffixMatch[1]);
          quantity = Number.isFinite(parsed) ? parsed : 1;
          unit = suffixMatch[2];
          rawQuantity = suffixMatch[0].trim();
          working = before;
        }
      }
    }
  }

  const name = working.replace(/^[\s\-—]+|[\s\-—]+$/g, '').trim();
  return { name, quantity, unit, rawQuantity, explicitAmount, explicitUnit, sugarFactor };
}

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[\s()（）·,，、\-_/]+/g, '');
}

function findRecipeMatch(name: string, recipes: Recipe[]): Recipe | undefined {
  const query = normalizeName(name);
  if (!query) return undefined;

  const candidates = recipes.filter((recipe) => {
    const normalized = normalizeName(recipe.name ?? '');
    if (!normalized) return false;
    return query === normalized || query.includes(normalized) || normalized.includes(query);
  });
  if (candidates.length === 0) return undefined;

  const byLengthDesc = (a: Recipe, b: Recipe) =>
    normalizeName(b.name).length - normalizeName(a.name).length;

  // 1) 精确同名
  const exact = candidates.find((recipe) => normalizeName(recipe.name) === query);
  if (exact) return exact;

  // 2) 输入包含完整食谱名（先精确包含，最长名称优先，避免「鸡蛋」抢走「番茄炒蛋」）
  const containedInQuery = candidates
    .filter((recipe) => query.includes(normalizeName(recipe.name)))
    .sort(byLengthDesc);
  if (containedInQuery.length > 0) return containedInQuery[0];

  // 3) 食谱名包含输入（双向子串匹配）
  const containsQuery = candidates
    .filter((recipe) => normalizeName(recipe.name).includes(query))
    .sort(byLengthDesc);
  return containsQuery[0];
}

const FALLBACK = { calories: 250, protein: 10, carbs: 30, fat: 9 };

function buildItem(token: string, recipes: Recipe[]): EstimatedFoodItem {
  const parsed = parseItemText(token);
  const displayName = parsed.name || token.trim();
  const recipe = findRecipeMatch(parsed.name, recipes);

  if (!recipe) {
    const quantity = parsed.explicitAmount !== undefined ? 1 : parsed.quantity;
    const servingLabel =
      parsed.explicitAmount !== undefined
        ? `${parsed.explicitAmount}${parsed.explicitUnit}`
        : parsed.rawQuantity || `${quantity}份`;
    return {
      name: displayName,
      calories: Math.round(FALLBACK.calories * quantity * parsed.sugarFactor),
      protein: round1(FALLBACK.protein * quantity),
      carbs: round1(FALLBACK.carbs * quantity),
      fat: round1(FALLBACK.fat * quantity),
      servings: quantity,
      servingLabel,
      confidence: 'local-fallback',
      note: '未在本地库命中，可入账后微调',
    };
  }

  let servings: number;
  let servingLabel: string;
  if (parsed.explicitAmount !== undefined) {
    servings =
      recipe.servingSize > 0
        ? round2(parsed.explicitAmount / recipe.servingSize)
        : 1;
    servingLabel = `${parsed.explicitAmount}${parsed.explicitUnit}`;
  } else {
    servings = parsed.quantity;
    servingLabel = parsed.rawQuantity || `${parsed.quantity}份`;
  }

  const calories = Math.round(recipe.calories * servings * parsed.sugarFactor);
  const protein = round1(recipe.protein * servings);
  const carbs = round1(recipe.carbs * servings);
  const fat = round1(recipe.fat * servings);

  return {
    name: recipe.name,
    calories,
    protein,
    carbs,
    fat,
    servings,
    servingLabel,
    ...(recipe.id !== undefined ? { matchedRecipeId: recipe.id } : {}),
    confidence: 'local-match',
  };
}

export function estimateMealLocally(text: string, recipes: Recipe[]): MealEstimateResult {
  const tokens = splitMealText(text);
  const items = tokens.map((token) => buildItem(token, recipes));
  const fallbackCount = items.filter((item) => item.confidence === 'local-fallback').length;

  let note: string;
  if (items.length === 0) {
    note = '没有识别到食物，请输入今天吃了什么。';
  } else if (fallbackCount > 0) {
    note = `本地估算 ${items.length} 项，其中 ${fallbackCount} 项未命中本地库，可入账后微调。`;
  } else {
    note = `本地估算 ${items.length} 项。`;
  }

  return { items, source: 'local', note };
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function parseRemoteItems(payload: unknown): { items: EstimatedFoodItem[]; note?: string } | null {
  const rawItems = Array.isArray(payload)
    ? payload
    : payload && typeof payload === 'object' && Array.isArray((payload as { items?: unknown }).items)
      ? (payload as { items: unknown[] }).items
      : null;
  if (!rawItems || rawItems.length === 0) return null;

  const items: EstimatedFoodItem[] = [];
  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object') return null;
    const record = raw as Record<string, unknown>;
    const name = typeof record.name === 'string' ? record.name.trim() : '';
    if (!name) return null;

    const calories = toFiniteNumber(record.calories);
    const protein = toFiniteNumber(record.protein);
    const carbs = toFiniteNumber(record.carbs);
    const fat = toFiniteNumber(record.fat);
    if (calories === null || protein === null || carbs === null || fat === null) {
      return null;
    }

    const servingsParsed = toFiniteNumber(record.servings);
    const servings = servingsParsed !== null && servingsParsed > 0 ? servingsParsed : 1;
    const confidence: EstimateConfidence =
      record.confidence === 'ai' ||
      record.confidence === 'local-match' ||
      record.confidence === 'local-fallback'
        ? record.confidence
        : 'ai';
    const servingLabel =
      typeof record.servingLabel === 'string' && record.servingLabel.trim()
        ? record.servingLabel.trim()
        : `${servings}份`;

    const item: EstimatedFoodItem = {
      name,
      calories,
      protein,
      carbs,
      fat,
      servings,
      servingLabel,
      confidence,
    };
    const matched = toFiniteNumber(record.matchedRecipeId);
    if (matched !== null) item.matchedRecipeId = matched;
    if (typeof record.note === 'string' && record.note.trim()) item.note = record.note.trim();
    items.push(item);
  }

  const payloadNote =
    payload &&
    typeof payload === 'object' &&
    !Array.isArray(payload) &&
    typeof (payload as { note?: unknown }).note === 'string'
      ? (payload as { note: string }).note
      : undefined;
  return { items, note: payloadNote };
}

async function requestAiEstimate(
  endpoint: string,
  text: string,
  mealType: Recipe['mealType'],
): Promise<{ items: EstimatedFoodItem[]; note: string } | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, mealType }),
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const payload: unknown = await response.json();
    const parsed = parseRemoteItems(payload);
    if (!parsed) return null;
    return {
      items: parsed.items,
      note: parsed.note ?? `AI 估算完成，共 ${parsed.items.length} 项。`,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function estimateMeal(
  text: string,
  mealType: Recipe['mealType'],
  recipes: Recipe[],
): Promise<MealEstimateResult> {
  if (!text.trim()) return estimateMealLocally(text, recipes);

  const endpoint = getAiEstimateEndpoint();
  if (!endpoint) return estimateMealLocally(text, recipes);

  const remote = await requestAiEstimate(endpoint, text, mealType);
  if (remote) {
    return { items: remote.items, source: 'ai', note: remote.note };
  }
  return estimateMealLocally(text, recipes);
}
