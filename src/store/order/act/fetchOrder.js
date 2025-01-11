import { createAsyncThunk } from '@reduxjs/toolkit';
import Axios from '../../../api/Axios';

const fetchOrder = createAsyncThunk('order/fetchOrder', async (orderId , {rejectWithValue}) => {
    try {
      const response = await Axios.get(`/order/${orderId}`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
});

export default fetchOrder;
