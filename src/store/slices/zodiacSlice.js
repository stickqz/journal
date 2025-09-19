import { createSlice } from '@reduxjs/toolkit';


const zodiacSlice = createSlice({
    name: 'zodiac',
    initialState: {
        sign: 'aries',
    },
    reducers: {
        setSign: (state, action) => {
            state.sign = action.payload;
        },
    },
});


export const { setSign } = zodiacSlice.actions;
export default zodiacSlice.reducer;
