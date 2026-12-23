import { createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    categories: [],
    loading: true,
  },
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setCategory: (state, action) => {
      state.categories = action.payload;
    },
    setProductLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setProducts, setCategory, setProductLoading } =
  productsSlice.actions;

export default productsSlice.reducer;
