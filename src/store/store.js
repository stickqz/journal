import { configureStore } from '@reduxjs/toolkit';
import zodiacReducer from './slices/zodiacSlice';
import horoscopeReducer from './slices/horoscopeSlice';
import journalsReducer from './slices/journalSlice';


export const store = configureStore({
    reducer: {
        zodiac: zodiacReducer,
        horoscope: horoscopeReducer,
        journals: journalsReducer,
    },
});
