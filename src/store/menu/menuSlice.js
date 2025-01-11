import { createSlice } from '@reduxjs/toolkit';
import fetchMenu from './act/fetchMenu';

const menuSlice = createSlice({
    name: 'menu',
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchMenu.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchMenu.fulfilled, (state, action) => {
            state.loading = false;
            state.items = action.payload;
        })
        .addCase(fetchMenu.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        });
    },
});

export { fetchMenu };

export default menuSlice.reducer;
