
export interface Product {
  id: string;
  name: string;
  price: number;
  color: string;
  image: string;
  tag?: string;
  badgeType?: 'default' | 'hot' | 'new';
}

export interface Category {
  title: string;
  subtitle: string;
  image: string;
}
