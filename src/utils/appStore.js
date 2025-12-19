import { configureStore } from '@reduxjs/toolkit'
import cartReducer from "./cartSlice"
const appStore = configureStore({
  reducer: {
    cart: cartReducer
    // there are many reducers create
  }
})


export default appStore