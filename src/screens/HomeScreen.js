import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import JournalEntry from '../components/JournalEntry';
import Horoscope from '../components/Horoscope';

import { formatDate } from '../utils';
import { fetchJournals, deleteJournal } from '../store/slices/journalSlice';
import { fetchHoroscope } from '../store/slices/horoscopeSlice';


const HomeScreen = ({ navigation }) => {
    const dispatch = useDispatch();
    const isFocused = useIsFocused();
    const { sign } = useSelector((state) => state.zodiac);
    const { entries: journals, loading: journalsLoading } = useSelector((state) => state.journals);

    useEffect(() => {
        dispatch(fetchHoroscope(sign));

        if (isFocused)
            dispatch(fetchJournals());

    }, [dispatch, sign, isFocused]);


    const handleDelete = (key) => {
        dispatch(deleteJournal(key));
    };


    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Astro Journal</Text>
            <Text style={styles.date}>{formatDate(new Date())}</Text>

            <Horoscope />

            <View style={styles.buttonContainer}>
                <Button
                    title="Write Journal"
                    onPress={() => navigation.navigate('Journal', { journalId: Date.now().toString() })}
                    color="#239BA7"
                />
            </View>

            <Text style={styles.journalHeader}>
                Past Entries
            </Text>
            {journalsLoading ? <ActivityIndicator /> : (
                <FlatList
                    data={journals}
                    keyExtractor={(item) => item.key}
                    renderItem={({ item }) => <JournalEntry journal={item} handleDelete={handleDelete} />}
                    ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20, color: '#666' }}>No journal entries.</Text>}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
        backgroundColor: '#FFF2EB',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#4F200D',
    },
    date: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    journalHeader: {
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 30,
        marginBottom: 15,
        color: '#4F200D',
    },
    buttonContainer: {
        marginTop: 20,
        marginBottom: 20,
    }
});

export default HomeScreen;
