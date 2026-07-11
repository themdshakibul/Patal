export type Occasion = 'birthday' | 'apology' | 'sympathy' | 'love' | 'congratulations' | 'anniversary' | 'thanks';
export type Origin = 'local' | 'imported';
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled';
export type OrderType = 'instant' | 'custom';

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  memberSince: string;
}

export interface Item {
  _id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  occasion: Occasion[];
  origin: Origin;
  category: 'flower' | 'bouquet';
  stock: number;
  createdBy: string;
}
