import AsyncStorage from "@react-native-async-storage/async-storage";


export const storeData = async (key, value) => {
    try {
        const val = JSON.stringify(value);
        await AsyncStorage.setItem(key, val);
    } catch (e) {
        console.error("Error saving data", e);
    }
};


export const getData = async (key) => {
    try {
        const val = await AsyncStorage.getItem(key);
        return val != null ? JSON.parse(val) : null;
    } catch (e) {
        console.error("Error fetching data", e);
    }
};


export const getAllJournalEntries = async () => {
    try {
        const keys = await AsyncStorage.getAllKeys();
        const jKeys = keys.filter(key => key.startsWith('journal_'));
        const entries = await AsyncStorage.multiGet(jKeys);

        return entries.map(([key, value]) => {
            if (value) {
                const [_, sign] = key.split('_');
                return { key, sign, entry: JSON.parse(value) };
            }
            return null;
        }).filter(Boolean); // Filter out null entries
    } catch (e) {
        console.error("Error fetching all journal entries", e);
        return [];
    }
};


export const deleteJournalEntry = async (key) => {
    try {
        await AsyncStorage.removeItem(key);
    } catch (e) {
        console.error("Error deleting data", e);
    }
};


export const formatDate = (timestamp, options = {}) => {
    const date = new Date(timestamp);
    const opts = {
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        ...(options.year && { year: 'numeric' }),
        ...(options.time && { hour: '2-digit', minute: '2-digit' })
    };
    return date.toLocaleString('en-US', opts);
};
