import { describe, it, expect } from 'vitest';
import { inferCookingMethod, inferPortionHint, COOKING_METHOD_META } from '../foodMeta';

describe('foodMeta', () => {
  it('prefers explicit cookingMethod and portionHint when provided', () => {
    expect(
      inferCookingMethod({ name: '番茄炒蛋', category: 'home-cooking', cookingMethod: 'steamed' }),
    ).toBe('steamed');
    expect(
      inferPortionHint({
        name: '米饭',
        category: 'staple',
        servingSize: 150,
        servingUnit: 'g',
        portionHint: '刚好一平碗',
      }),
    ).toBe('刚好一平碗');
  });

  it('infers cooking methods from Chinese dish names and categories', () => {
    expect(inferCookingMethod({ name: '油条', category: 'breakfast' })).toBe('deep-fried');
    expect(inferCookingMethod({ name: '番茄炒蛋', category: 'home-cooking' })).toBe('stir-fried');
    expect(inferCookingMethod({ name: '白馒头', category: 'breakfast' })).toBe('steamed');
    expect(inferCookingMethod({ name: '烤红薯', category: 'staple' })).toBe('baked');
    expect(inferCookingMethod({ name: '番茄牛腩炖汤', category: 'home-cooking' })).toBe('stewed');
    expect(inferCookingMethod({ name: '水煮蛋', category: 'breakfast' })).toBe('boiled');
    expect(inferCookingMethod({ name: '苹果', category: 'fruit' })).toBe('raw');
    expect(COOKING_METHOD_META['deep-fried'].oilHint).toBe('高吸油');
  });

  it('infers intuitive portion hints by category and servingSize', () => {
    expect(inferPortionHint({ name: '白米饭', category: 'staple', servingSize: 150, servingUnit: 'g' })).toBe(
      '约 1 小碗',
    );
    expect(inferPortionHint({ name: '鸡胸肉', category: 'meat', servingSize: 120, servingUnit: 'g' })).toBe(
      '约 1 掌心',
    );
    expect(inferPortionHint({ name: '冰美式', category: 'beverage', servingSize: 360, servingUnit: 'ml' })).toBe(
      '约 1 中杯',
    );
    expect(inferPortionHint({ name: '水煮鸡蛋', category: 'breakfast', servingSize: 110, servingUnit: 'g' })).toBe(
      '约 2 个',
    );
  });
});
