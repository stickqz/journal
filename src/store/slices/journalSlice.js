import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAllJournalEntries, deleteJournalEntry, storeData } from '../../utils';


export const fetchJournals = createAsyncThunk('journals/fetchJournals', async () => {
    const journals = await getAllJournalEntries();
    return journals;
});


export const saveJournal = createAsyncThunk('journals/saveJournal', async ({ key, entry }) => {
    await storeData(key, entry);
    return { key, entry };
});


export const deleteJournal = createAsyncThunk('journals/deleteJournal', async (key) => {
    await deleteJournalEntry(key);
    return key;
});


const journalsSlice = createSlice({
    name: 'journals',
    initialState: {
        entries: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchJournals.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchJournals.fulfilled, (state, action) => {
                state.loading = false;
                state.entries = action.payload.sort((a, b) => parseInt(b.key.split('_').pop()) - parseInt(a.key.split('_').pop()));
            })
            .addCase(fetchJournals.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(saveJournal.fulfilled, (state, action) => {
                const { key, entry } = action.payload;
                const existingIndex = state.entries.findIndex(e => e.key === key);
                if (existingIndex !== -1) {
                    state.entries[existingIndex].entry = entry;
                } else {
                    const [_, sign] = key.split('_');
                    state.entries.unshift({ key, sign, entry });
                }
            })
            .addCase(deleteJournal.fulfilled, (state, action) => {
                state.entries = state.entries.filter(e => e.key !== action.payload);
            });
    },
});


export default journalsSlice.reducer;
