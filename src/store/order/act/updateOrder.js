import { createAsyncThunk } from "@reduxjs/toolkit";
import Axios from "../../../api/Axios";

const updateOrder = createAsyncThunk('orders/updateOrder', async ({ id, updateObj },{rejectWithValue}) => {
    try{
        const response = await Axios.patch(`/order/${id}`, updateObj);
        return response.data;
    }catch (error){
        return rejectWithValue(error.message);
    }
});

export default updateOrder;
