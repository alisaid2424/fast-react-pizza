import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import getPosition from '../../../services/getPosition';

export const fetchAddress = createAsyncThunk('user/fetchAddress', async (_, { rejectWithValue }) => {
    try {
        // 1) Get the user's geolocation position
        const positionObj = await getPosition();
        const position = {
            latitude: positionObj.coords.latitude,
            longitude: positionObj.coords.longitude,
        };

        // 2) Fetch the user's address using Axios
        const { data: addressObj } = await axios.get(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.latitude}&longitude=${position.longitude}`
        );

        const address = `${addressObj?.locality || ''}, ${addressObj?.city || ''} ${addressObj?.postcode || ''}, ${addressObj?.countryName || ''}`;

        return { position, address };
    } catch (err) {
        return rejectWithValue(err.response ? err.response.data : err.message);
    }
});

export default fetchAddress;
