import type { CookingMethod, Recipe } from '../db/database';

export interface CookingMethodMeta {
  label: string;
  oilHint: string;
}

export const COOKING_METHOD_META: Record<CookingMethod, CookingMethodMeta> = {
  steamed: { label: '蒸', oilHint: '少油' },
  boiled: { label: '煮/汆', oilHint: '清淡' },
  'stir-fried': { label: '炒', oilHint: '含烹调油' },
  'deep-fried': { label: '煎/炸', oilHint: '高吸油' },
  baked: { label: '烤/烘', oilHint: '中油' },
  raw: { label: '鲜食/凉拌', oilHint: '极少油' },
  stewed: { label: '炖/焖/汤', oilHint: '注意汤油' },
  other: { label: '其他', oilHint: '' },
};

export const COOKING_METHODS = Object.keys(COOKING_METHOD_META) as CookingMethod[];

/** 按显式标注或菜名/分类关键词推断烹饪方式 */
export function inferCookingMethod(recipe: Pick<Recipe, 'name' | 'category' | 'cookingMethod'>): CookingMethod {
  if (recipe.cookingMethod) return recipe.cookingMethod;
  const n = recipe.name;

  if (/油条|油饼|炸|脆皮|鸡排|薯条|薯片|锅包肉|糖醋里脊|天妇罗|煎|手抓饼|煎饼|生煎|锅贴|蛋挞|甜甜圈/.test(n)) {
    return 'deep-fried';
  }
  if (/炒|宫保|鱼香|回锅|小炒|干煸|辣子|地三鲜|麻婆|毛血旺|盖浇|盖饭|炒饭|炒面|炒粉|河粉|扒/.test(n)) {
    return 'stir-fried';
  }
  if (/蒸|馒头|包子|花卷|烧卖|肠粉|发糕|窝头|小笼/.test(n)) {
    return 'steamed';
  }
  if (/烤|吐司|面包|披萨|汉堡|贝果|可颂|蛋糕|饼干|红薯|地瓜|曲奇|麦芬|三明治|卷饼/.test(n)) {
    return 'baked';
  }
  if (/炖|焖|煲|红烧|卤|汤|粥|火锅|麻辣烫|冒菜|关东煮|酸菜鱼|水煮肉|牛腩|排骨汤/.test(n)) {
    return 'stewed';
  }
  if (/煮|白灼|水饺|饺子|馄饨|抄手|面条|汤面|拌面|米线|粉丝|螺蛳粉|豆浆|牛奶|茶叶蛋|荷包蛋|水煮蛋|玉米|燕麦/.test(n)) {
    return 'boiled';
  }
  if (
    recipe.category === 'fruit' ||
    recipe.category === 'beverage' ||
    /凉拌|沙拉|酸奶|刺身|生菜|黄瓜|圣女果|拍黄瓜|坚果|核桃|巴旦木/.test(n)
  ) {
    return 'raw';
  }
  if (recipe.category === 'hotpot') return 'stewed';
  if (recipe.category === 'home-cooking') return 'stir-fried';
  if (recipe.category === 'fast-food') return 'baked';
  return 'other';
}

/** 按显式标注或分类/克数推断直观日常份量提示 */
export function inferPortionHint(
  recipe: Pick<Recipe, 'name' | 'category' | 'servingSize' | 'servingUnit' | 'portionHint'>,
): string {
  if (recipe.portionHint?.trim()) return recipe.portionHint.trim();

  const { name, category, servingSize: size, servingUnit: unit } = recipe;
  const u = unit.trim().toLowerCase();

  if (u === '个' || u === '根' || u === '片' || u === '碗' || u === '杯' || u === '份' || u === '袋' || u === '瓶') {
    return `约 ${size} ${unit}`;
  }

  if (u === 'ml' || category === 'beverage') {
    if (size <= 250) return '约 1 小杯';
    if (size <= 400) return '约 1 中杯';
    return '约 1 大杯';
  }

  if (/鸡蛋|水煮蛋|茶叶蛋|荷包蛋|煎蛋/.test(name)) {
    const count = Math.max(1, Math.round(size / 55));
    return `约 ${count} 个`;
  }
  if (/馒头|包子|玉米|红薯|香蕉|苹果|橙子|梨|桃/.test(name)) {
    return size <= 120 ? '约 1 个' : '约 1 大个';
  }
  if (/米饭|糙米饭|杂粮饭|粥|面|米线|粉/.test(name) || category === 'staple') {
    if (size <= 120) return '约半碗';
    if (size <= 220) return '约 1 小碗';
    return '约 1 大碗';
  }
  if (category === 'meat') {
    if (size <= 80) return '约半掌心';
    if (size <= 150) return '约 1 掌心';
    return '约 1.5 掌心';
  }
  if (category === 'vegetable') {
    return size <= 120 ? '约 1 拳头' : '约 1 小盘';
  }
  if (category === 'fruit') {
    return size <= 150 ? '约 1 拳头' : '约 1 小碗';
  }
  if (category === 'home-cooking' || category === 'hotpot') {
    return size <= 180 ? '约半盘' : '约 1 人份';
  }
  if (category === 'snack-dessert') {
    return size <= 40 ? '约 1 小把' : '约 1 小份';
  }
  return `约 ${size}${unit}`;
}

/** 浏览器端将菜品图居中裁切并压缩为轻量 JPEG Data URL（防止撑爆 IndexedDB） */
export async function compressImageToDataUrl(
  file: File,
  maxSize = 160,
  quality = 0.78,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('读取图片失败'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('无法解析该图片格式'));
      img.onload = () => {
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        const canvas = document.createElement('canvas');
        canvas.width = maxSize;
        canvas.height = maxSize;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('浏览器不支持画布压缩'));
          return;
        }
        ctx.fillStyle = '#f8faf4';
        ctx.fillRect(0, 0, maxSize, maxSize);
        ctx.drawImage(img, sx, sy, side, side, 0, 0, maxSize, maxSize);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
