export interface Item {
  id: string;
  listId: string;
  name: string;
  photoUrl: string | null;
  quantity: number;
  stores: string[];
  isPurchased: boolean;
  createdAt: number;
}

export interface ShoppingList {
  id: string;
  name: string;
  users: string[];
}
