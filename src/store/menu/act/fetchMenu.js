import { createAsyncThunk } from '@reduxjs/toolkit';
import Axios from '../../../api/Axios';

export const fetchMenu = createAsyncThunk(
  'menu/fetchMenu',
  async (_, { rejectWithValue }) => {
    try {
      const response = await Axios.get(`/menu`);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export default fetchMenu;
