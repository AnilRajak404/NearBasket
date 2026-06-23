import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "product",

  initialState: {
    products: [],
    cart: [],
    addresses: [],
    selectedAddress: null,
  },

  reducers: {

    // PRODUCTS

    setProducts: (state, action) => {
      state.products = action.payload;
    },

    // CART

    setCart: (state, action) => {
      state.cart = action.payload;
    },

    // ADD ADDRESS

    addAddress: (state, action) => {

      if (!state.addresses) {
        state.addresses = [];
      }

      state.addresses.push(action.payload);
    },

    // SELECT ADDRESS

    setSelectedAddress: (state, action) => {

      state.selectedAddress = action.payload;
    },

    // DELETE ADDRESS

    deleteAddress: (state, action) => {

      state.addresses = state.addresses.filter(
        (_, index) => index !== action.payload
      );

      // RESET SELECTED ADDRESS

      if (state.selectedAddress === action.payload) {

        state.selectedAddress = null;
      }
    },
  },
});

export const {
  setProducts,
  setCart,
  addAddress,
  setSelectedAddress,
  deleteAddress,
} = productSlice.actions;

export default productSlice.reducer;