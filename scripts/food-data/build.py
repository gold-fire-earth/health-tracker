import csv, json, os, datetime

BASE = '.data-src/usda_sr/FoodData_Central_sr_legacy_food_csv_2018-04'
TFND = '.data-src/tfnd/20_2.csv'
OUT_RECIPES = 'src/data/presetRecipes.ts'
OUT_SOURCES = 'src/data/foodSources.ts'
REPORT = 'scripts/food-data/build-report.json'
VERSION = 4

NUTRIENTS = {'1008': 'kcal', '2047': 'kcal_atw', '1003': 'protein', '1004': 'fat', '1005': 'carbs', '1079': 'fiber', '1093': 'sodium'}
foods = {r['fdc_id']: r for r in csv.DictReader(open(BASE + '/food.csv', encoding='utf-8-sig'))}
vals = {}
for row in csv.DictReader(open(BASE + '/food_nutrient.csv', encoding='utf-8-sig')):
    if row['nutrient_id'] in NUTRIENTS:
        try: amount = float(row['amount'])
        except (TypeError, ValueError): continue
        vals.setdefault(row['fdc_id'], {})[NUTRIENTS[row['nutrient_id']]] = amount

# TFND
tfnd_rows = list(csv.DictReader(open(TFND, encoding='utf-8-sig')))
tfnd = {}
for r in tfnd_rows:
    f = tfnd.setdefault(r['整合編號'], {'name': r['樣品名稱'], 'cat': r['食品分類'], 'n': {}})
    f['n'][r['分析項']] = r['每100克含量'].strip()

def tfnd_num(f, key):
    try: return float(f['n'].get(key, '') or 0)
    except ValueError: return 0.0

def tfnd_per100(fid):
    f = tfnd[fid]
    return {
        'kcal': tfnd_num(f, '熱量'),
        'protein': tfnd_num(f, '粗蛋白'),
        'fat': tfnd_num(f, '粗脂肪'),
        'carbs': tfnd_num(f, '總碳水化合物'),
        'fiber': tfnd_num(f, '膳食纖維'),
        'sodium': tfnd_num(f, '鈉'),
    }

ingredients = json.load(open('scripts/food-data/ingredients.json', encoding='utf-8'))
dishes = json.load(open('scripts/food-data/dishes.json', encoding='utf-8'))

missing = []
def per100(fid):
    v = vals.get(str(fid), {})
    kcal = v.get('kcal')
    if kcal is None: kcal = v.get('kcal_atw')
    if kcal is None:
        missing.append(fid); kcal = 0
    return {'kcal': kcal, 'protein': v.get('protein', 0), 'fat': v.get('fat', 0), 'carbs': v.get('carbs', 0), 'fiber': v.get('fiber', 0), 'sodium': v.get('sodium', 0)}

nut = {str(k): per100(k) for k in ingredients}
nut['water'] = {'kcal': 0, 'protein': 0, 'fat': 0, 'carbs': 0, 'fiber': 0, 'sodium': 0}

def r1(x): return round(x + 1e-9, 1)
def ri(x): return int(round(x + 1e-9))

recipes = []
for d in dishes:
    total = {'kcal': 0.0, 'protein': 0.0, 'fat': 0.0, 'carbs': 0.0, 'fiber': 0.0, 'sodium': 0.0}
    grams_total = 0.0
    src_ids = []
    ing_out = []
    tfnd_id = d.get('tfnd')
    if tfnd_id:
        n100 = tfnd_per100(tfnd_id)
        grams_total = sum(g for _, g in d['items'])
        for k in total: total[k] = n100[k] * grams_total / 100.0
        src_ids = [tfnd_id]
        ing_out = [{'name': tfnd[tfnd_id]['name'], 'grams': grams_total}]
        source = {
            'name': '食品營養成分資料庫 TFND',
            'version': '食品藥物管理署（2025-10）',
            'ids': src_ids,
            'url': 'https://data.fda.gov.tw/',
        }
    else:
        for fid, grams in d['items']:
            n = nut[str(fid)]
            grams_total += grams
            for k in total: total[k] += n[k] * grams / 100.0
            if fid != 'water':
                src_ids.append(int(fid))
                ing_out.append({'name': ingredients[str(fid)]['zh'], 'grams': grams})
        source = {
            'name': 'USDA FoodData Central',
            'version': 'SR Legacy (2018-04)',
            'ids': sorted(set(src_ids)),
            'url': 'https://fdc.nal.usda.gov/',
        }
    if grams_total <= 0: continue
    per100_out = {k: total[k] / grams_total * 100 for k in total}
    recipes.append({
        'name': d['name'],
        'mealType': d['meal'],
        'category': d['cat'],
        'servingSize': ri(grams_total * 10) / 10,
        'servingUnit': d.get('unit', 'g'),
        'calories': ri(total['kcal']),
        'protein': r1(total['protein']),
        'carbs': r1(total['carbs']),
        'fat': r1(total['fat']),
        'isPreset': True,
        'per100': {
            'calories': ri(per100_out['kcal']),
            'protein': r1(per100_out['protein']),
            'carbs': r1(per100_out['carbs']),
            'fat': r1(per100_out['fat']),
            'fiber': r1(per100_out['fiber']),
            'sodium': ri(per100_out['sodium']),
        },
        'source': source,
        'ingredients': ing_out,
        'dataVersion': VERSION,
    })

meal_order = {'breakfast': 0, 'lunch': 1, 'dinner': 2, 'snack': 3}
recipes.sort(key=lambda r: (meal_order.get(r['mealType'], 9), r['category'], r['name']))

header = '''import type { Recipe } from '../db/database';

/**
 * 内置食谱（数据版本 %d，2026-12-18）：
 * - 单一食材/可直接测量的食物：食品營養成分資料庫 TFND（台灣食藥署）
 * - 混合菜品：食材克数 × USDA FoodData Central SR Legacy
 * 生成脚本 scripts/food-data/build.py；说明见 doc/food-data.md。
 */
export const PRESET_DATA_VERSION = %d;

const presetRecipes: Omit<Recipe, 'id'>[] = ''' % (VERSION, VERSION)
body = json.dumps(recipes, ensure_ascii=False, indent=2)
open(OUT_RECIPES, 'w', encoding='utf-8').write(header + body + ';\n\nexport default presetRecipes;\n')

sources = {
    'version': VERSION,
    'updatedAt': '2026-12-18',
    'sources': [
        {
            'id': 'usda',
            'name': 'USDA FoodData Central',
            'dataset': 'SR Legacy',
            'released': '2018-04',
            'url': 'https://fdc.nal.usda.gov/download-datasets.html',
            'license': 'Public domain（美国政府作品）',
            'usedFor': '混合菜品的食材每 100 g 值',
        },
        {
            'id': 'tfnd',
            'name': '食品營養成分資料庫（TFND）',
            'dataset': '衛生福利部食品藥物管理署',
            'released': '2025-10',
            'url': 'https://data.fda.gov.tw/',
            'license': '政府資料開放授權條款第 1 版（OGDL 1.0），使用時須標示來源',
            'usedFor': '单一食材、可直接测量的食物（水果、蔬菜、乳品、蛋、豆腐、水餃、飲料等）',
        },
    ],
    'method': 'TFND 条目直接取每 100 g 值；其余菜品按食材克数加权，食材值来自 USDA SR Legacy。',
    'limitations': [
        '混合菜品的配比是编辑设定，不是实验室实测；烹饪损失与吸油量未建模。',
        '食材按生重计；TFND 条目按其原始样态（生/熟）记录。',
        '白飯、糙米飯未切换到 TFND：其每 100 g 熱量（183/…) 与常见食物成分表差异较大，待人工核对。',
        '飲品按 1 ml ≈ 1 g 处理。',
    ],
}
open(OUT_SOURCES, 'w', encoding='utf-8').write('export const FOOD_DATA = ' + json.dumps(sources, ensure_ascii=False, indent=2) + ' as const;\n')

tfnd_count = sum(1 for d in dishes if d.get('tfnd'))
report = {
    'generatedAt': datetime.datetime.now().isoformat(timespec='seconds'),
    'version': VERSION,
    'recipes': len(recipes),
    'tfndRecipes': tfnd_count,
    'usdaRecipes': len(recipes) - tfnd_count,
    'missingNutrients': missing,
    'unmatchedFoods': [f for f in ingredients if str(f) not in vals],
}
open(REPORT, 'w', encoding='utf-8').write(json.dumps(report, ensure_ascii=False, indent=2))
print(json.dumps(report, ensure_ascii=False, indent=2))
for r in recipes:
    if r['source']['name'].startswith('食品'):
        print(r['name'], r['servingSize'], r['calories'], r['protein'], r['per100'])
