
export type ShoppingCategory =
  | 'Groceries'
  | 'Electronics'
  | 'Household'
  | 'Personal Care'
  | 'Clothing'
  | 'Other';

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  category: ShoppingCategory;
  purchased: boolean;
  createdAt: string;
}

export interface ShoppingState {
  items: ShoppingItem[];
}
