export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  longDescription: string;
  category: string;
  vendor: string;
  images: string[];
  colors?: ProductColor[];
  sizes?: string[];
  reviews: number;
  rating: number;
  sku: string;
}

export interface Review {
  id: string;
  userName: string;
  userProfileImage?: string;
  rating: number;
  date: string;
  variant: string;
  content: string;
  images?: string[];
  sellerResponse?: string;
  helpfulCount: number;
}

export interface CartItem extends Product {
  quantity: number;
}