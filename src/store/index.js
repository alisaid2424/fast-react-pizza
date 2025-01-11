import { configureStore } from '@reduxjs/toolkit';
import userReducer from './user/userSlice';
import cartReducer from './cartSlice';
import menuReducer from './menu/menuSlice';
import orderReducer from './order/orderSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    menu: menuReducer,
    myOrder: orderReducer,
  },
});

export default store;
