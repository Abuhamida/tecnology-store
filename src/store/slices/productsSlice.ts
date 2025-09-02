import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductsState, Product } from '@/types';

const initialState: ProductsState = {
  products: [],
  filteredProducts: [],
  selectedCategory: 'all',
  sortBy: 'featured',
  priceRange: [0, 1000],
  searchQuery: '',
};

// Helper function to apply filters
const applyFilters = (state: ProductsState) => {
  let filtered = state.products;
  
  // Filter by category
  if (state.selectedCategory !== 'all') {
    filtered = filtered.filter(product => product.category === state.selectedCategory);
  }
  
  // Filter by price range
  filtered = filtered.filter(
    product => product.price >= state.priceRange[0] && product.price <= state.priceRange[1]
  );
  
  // Filter by search query
  if (state.searchQuery) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  }
  
  // Sort products
  switch (state.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // featured - no sorting or default sorting
      break;
  }
  
  state.filteredProducts = filtered;
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<Product[]>) {
      state.products = action.payload;
      state.filteredProducts = action.payload;
    },
    
    setCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      applyFilters(state);
    },
    
    setSortBy(state, action: PayloadAction<string>) {
      state.sortBy = action.payload;
      applyFilters(state);
    },
    
    setPriceRange(state, action: PayloadAction<[number, number]>) {
      state.priceRange = action.payload;
      applyFilters(state);
    },
    
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      applyFilters(state);
    },
  },
});

export const {
  setProducts,
  setCategory,
  setSortBy,
  setPriceRange,
  setSearchQuery,
} = productsSlice.actions;
export default productsSlice.reducer;