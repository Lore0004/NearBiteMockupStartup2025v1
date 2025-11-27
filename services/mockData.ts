import { Deal, DealType, StoreCategory, DonationTarget } from '../types';

export const MOCK_DEALS: Deal[] = [
  {
    id: 'd1',
    storeId: 's1',
    storeName: 'Bread & Butter Bakery',
    title: 'Surprise Pastry Bag',
    description: 'A mix of today’s freshly baked croissants, buns, and danishes.',
    originalPrice: 25.00,
    discountedPrice: 8.50,
    itemsLeft: 4,
    pickupTime: '8:00 PM - 9:30 PM',
    type: DealType.SURPRISE_BAG,
    imageUrl: 'https://picsum.photos/400/300?random=1',
    tags: ['Vegetarian', 'Pastry']
  },
  {
    id: 'd2',
    storeId: 's2',
    storeName: 'Monash Mart',
    title: 'Yogurt & Dairy Bundle',
    description: 'Assorted yogurts and milk expiring in 2-3 days.',
    originalPrice: 30.00,
    discountedPrice: 12.00,
    itemsLeft: 2,
    pickupTime: '6:00 PM - 10:00 PM',
    type: DealType.SPECIFIC_ITEM,
    imageUrl: 'https://picsum.photos/400/300?random=2',
    tags: ['Dairy', 'Chilled']
  },
  {
    id: 'd3',
    storeId: 's3',
    storeName: 'Nasi Kandar Pelita (Sunway)',
    title: 'Dinner Surprise Box',
    description: 'Delicious curry, rice and veggies saved from the dinner rush.',
    originalPrice: 18.00,
    discountedPrice: 7.00,
    itemsLeft: 10,
    pickupTime: '9:30 PM - 11:00 PM',
    type: DealType.SURPRISE_BAG,
    imageUrl: 'https://picsum.photos/400/300?random=3',
    tags: ['Halal', 'Spicy']
  },
  {
    id: 'd4',
    storeId: 's1',
    storeName: 'Bread & Butter Bakery',
    title: 'Sourdough Loaf (Sliced)',
    description: 'Artisan sourdough, baked this morning.',
    originalPrice: 15.00,
    discountedPrice: 6.00,
    itemsLeft: 1,
    pickupTime: '8:00 PM - 9:30 PM',
    type: DealType.SPECIFIC_ITEM,
    imageUrl: 'https://picsum.photos/400/300?random=4',
    tags: ['Vegan', 'Bread']
  }
];

export const getDealById = (id: string | undefined) => MOCK_DEALS.find(d => d.id === id);

export const MOCK_DONATIONS: DonationTarget[] = [
  {
    id: 'don1',
    name: 'Kechara Soup Kitchen',
    description: 'Provide warm meals for the homeless in KL city center.',
    targetAmount: 500,
    currentAmount: 340,
    imageUrl: 'https://picsum.photos/400/300?random=5',
    category: 'Homeless'
  },
  {
    id: 'don2',
    name: 'PAWS Animal Welfare',
    description: 'Sponsor food for rescued dogs and cats waiting for adoption.',
    targetAmount: 300,
    currentAmount: 125,
    imageUrl: 'https://picsum.photos/400/300?random=6',
    category: 'Animals'
  }
];