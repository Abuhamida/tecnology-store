export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  category: string;
  featured?: boolean;
  sale?: boolean;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  totalPrice: number;
  image: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface CartState {
  items: CartItem[];
  totalQuantity: number;
  totalAmount: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

export interface ProductsState {
  products: Product[];
  filteredProducts: Product[];
  selectedCategory: string;
  sortBy: string;
  priceRange: [number, number];
  searchQuery: string;
}

export interface RootState {
  cart: CartState;
  auth: AuthState;
  products: ProductsState;
}