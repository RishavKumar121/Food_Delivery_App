import { configureStore } from "@reduxjs/toolkit";
import CartReducer from "./cartSlice";

const store = configureStore({
  reducer: {
    myCart: CartReducer,
  },
});

export default store;
