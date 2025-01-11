import { createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../../api/Axios";

const createOrder = createAsyncThunk('order/createOrder', async (orderData, {rejectWithValue}) => {
    try {
      const response = await Axios.post(`/order`, orderData);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
});

export default createOrder;
