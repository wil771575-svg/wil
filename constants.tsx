
import { Product, Category } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Essential Boxy Tee',
    price: 45.00,
    color: 'Stone Grey',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    tag: '300 GSM',
    badgeType: 'default'
  },
  {
    id: '2',
    name: 'Subtle Statement Tee',
    price: 55.00,
    color: 'Antique White',
    image: 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?q=80&w=800&auto=format&fit=crop',
    tag: 'NEW',
    badgeType: 'new'
  },
  {
    id: '3',
    name: 'Midnight Dropped Shoulder',
    price: 42.00,
    color: 'Deep Navy',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop',
    tag: undefined,
    badgeType: 'default'
  },
  {
    id: '4',
    name: 'Vibe Signature Tee',
    price: 48.00,
    color: 'Electric Orange',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
    tag: 'HOT',
    badgeType: 'hot'
  }
];

export const CATEGORIES: Category[] = [
  {
    title: 'New Arrivals',
    subtitle: 'SHOP THE DROP',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Best Sellers',
    subtitle: 'MOST WANTED',
    image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=800&auto=format&fit=crop'
  },
  {
    title: 'Limited Edition',
    subtitle: 'RARE PIECES',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop'
  }
];
