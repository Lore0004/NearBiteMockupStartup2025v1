export enum DealType {
  SURPRISE_BAG = 'Surprise Bag',
  SPECIFIC_ITEM = 'Specific Item',
  DONATION = 'Donation'
}

export enum StoreCategory {
  BAKERY = 'Bakery',
  GROCERY = 'Grocery',
  CAFE = 'Café',
  RESTAURANT = 'Restaurant',
  SHELTER = 'Shelter' // For donation targets
}

export interface Store {
  id: string;
  name: string;
  category: StoreCategory;
  distance: string; // e.g., "0.4 km"
  rating: number;
  imageUrl: string;
  address: string;
}

export interface Deal {
  id: string;
  storeId: string;
  storeName: string; // Denormalized for easier UI
  title: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  itemsLeft: number;
  pickupTime: string;
  type: DealType;
  imageUrl: string;
  tags?: string[];
}

export interface DonationTarget {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  imageUrl: string;
  category: 'Homeless' | 'Animals';
}

export interface UserStats {
  moneySaved: number;
  mealsSaved: number;
  co2SavedKg: number;
}