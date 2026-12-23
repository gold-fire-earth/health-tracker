import type { Category } from '../db/database';

interface Props {
  category: Category;
  imageDataUrl?: string;
  alt?: string;
  size?: number;
}

const TONE: Record<Category, 'pine' | 'leaf' | 'orange' | 'seal'> = {
  breakfast: 'orange',
  staple: 'pine',
  meat: 'seal',
  'home-cooking': 'orange',
  vegetable: 'leaf',
  hotpot: 'seal',
  'fast-food': 'orange',
  packaged: 'pine',
  fruit: 'leaf',
  'snack-dessert': 'orange',
  beverage: 'pine',
};

function CategorySvg({ category }: { category: Category }) {
  switch (category) {
    case 'breakfast':
      // 蒸包 / 饺子轮廓
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 15.5c0-4.2 3.6-7.5 8-7.5s8 3.3 8 7.5c0 1.4-1.1 2.5-2.5 2.5h-11C5.1 18 4 16.9 4 15.5Z" />
          <path d="M9.5 8.5c.8 1.1 1.6 1.7 2.5 1.7s1.7-.6 2.5-1.7" />
          <path d="M9 5.5c0-.8.5-1.4.5-2M12 5c0-.8.5-1.4.5-2M15 5.5c0-.8.5-1.4.5-2" />
        </svg>
      );
    case 'staple':
      // 一碗米饭
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12h16a8 8 0 0 1-16 0Z" />
          <path d="M6.5 12a5.5 5.5 0 0 1 11 0" />
          <path d="M8.5 19.5h7" />
        </svg>
      );
    case 'meat':
      // 肉排 / 蛋白切片
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5.5 13.5c0-4.2 3.2-7.5 7.5-7.5 3.2 0 5.5 2 5.5 4.8 0 3.8-3.4 7.2-8.2 7.2-2.9 0-4.8-1.9-4.8-4.5Z" />
          <circle cx="13.5" cy="11" r="1.8" />
          <path d="M8.5 14.5c1.5.5 3.3.3 4.8-.6" />
        </svg>
      );
    case 'home-cooking':
      // 炒锅
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 12h12.5a6.25 6.25 0 0 1-12.5 0Z" />
          <path d="M16 12h4.5" />
          <path d="M7.5 8.5c0-.9.6-1.4.6-2.2M11.5 8.5c0-.9.6-1.4.6-2.2" />
        </svg>
      );
    case 'vegetable':
      // 叶片
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 5c-6.5.3-11.8 4.4-12.8 11.2-.2 1.1.7 2 1.8 1.8C14.8 17 18.7 11.7 19 5Z" />
          <path d="M5 19c2.5-2.6 5.4-5.4 9-8" />
        </svg>
      );
    case 'hotpot':
      // 火锅双耳锅
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 11h14v2a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6v-2Z" />
          <path d="M3 12h2M19 12h2" />
          <path d="M9 7.5c0-.9.5-1.5.5-2.2M12 7c0-.9.5-1.5.5-2.2M15 7.5c0-.9.5-1.5.5-2.2" />
        </svg>
      );
    case 'fast-food':
      // 简笔汉堡
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 11a7 7 0 0 1 14 0H5Z" />
          <path d="M4.5 14h15" />
          <path d="M5.5 17h13a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 17Z" />
        </svg>
      );
    case 'packaged':
      // 包装袋 / 便当盒
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="5" width="12" height="14" rx="2" />
          <path d="M6 9h12M9.5 13h5" />
        </svg>
      );
    case 'fruit':
      // 苹果 / 鲜果
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8.2c-1.8-1.4-5.5-.8-6 2.8-.5 3.6 1.9 7.8 4.4 7.8.9 0 1.2-.5 1.6-.5s.7.5 1.6.5c2.5 0 4.9-4.2 4.4-7.8-.5-3.6-4.2-4.2-6-2.8Z" />
          <path d="M12 8V5.5c0-1 .8-1.8 1.8-2" />
        </svg>
      );
    case 'snack-dessert':
      // 切片蛋糕
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 12.5 16 7l3.5 5.5H4.5Z" />
          <path d="M4.5 12.5v5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-5" />
          <path d="M4.5 15.8h15" />
        </svg>
      );
    case 'beverage':
      // 茶饮杯 + 吸管
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 9h10l-1.2 9.5a1.5 1.5 0 0 1-1.5 1.3H9.7a1.5 1.5 0 0 1-1.5-1.3L7 9Z" />
          <path d="M6 9h12M13 9l1.2-4.5h2.3" />
        </svg>
      );
  }
}

export function DishThumb({ category, imageDataUrl, alt = '', size = 32 }: Props) {
  if (imageDataUrl) {
    return (
      <span className="dish-thumb photo" style={{ width: size, height: size }}>
        <img src={imageDataUrl} alt={alt} loading="lazy" />
      </span>
    );
  }
  return (
    <span className={`dish-thumb tone-${TONE[category]}`} style={{ width: size, height: size }} aria-hidden="true">
      <CategorySvg category={category} />
    </span>
  );
}
