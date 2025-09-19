import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getHoroscope as fetchHoroscopeAPI } from '../../services/api';


export const fetchHoroscope = createAsyncThunk('horoscope/fetchHoroscope', async (sign, { rejectWithValue }) => {
    try {
        const { daily_prediction } = await fetchHoroscopeAPI(sign);
        return daily_prediction;

    } catch (error) {
        return rejectWithValue(error.toString());
    }
});


const horoscopeSlice = createSlice({
    name: 'horoscope',
    initialState: {
        horoscope: null,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchHoroscope.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchHoroscope.fulfilled, (state, action) => {
                state.loading = false;
                state.horoscope = action.payload;
            })
            .addCase(fetchHoroscope.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});


export default horoscopeSlice.reducer;
