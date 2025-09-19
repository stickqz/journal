import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import dustbin from '../../assets/dustbin.png';
import { formatDate } from '../utils';


const previewText = (text) => {
    if (text.length <= 20) return text;
    return text.substring(0, 20) + '...';
};


function JournalEntry({ journal, handleDelete }) {
    const navigation = useNavigation();

    return (
        <View style={styles.journalEntryContainer}>
            <TouchableOpacity style={{ flex: 1 }} onPress={() => navigation.navigate('Journal', { journalId: journal.key })}>
                <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View>
                        <Text style={styles.journalDate}>
                            {formatDate(parseInt(journal.key.split('_').pop()), { year: true, time: true })}
                        </Text>
                        <Text style={styles.journalPreview} numberOfLines={1}>
                            {previewText(journal.entry)}
                        </Text>
                    </View>

                    <TouchableOpacity onPress={() => handleDelete(journal.key)}>
                        <Image source={dustbin} style={{ width: 25, height: 25, tintColor: 'red' }} />
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </View>
    )
}


export default JournalEntry;


const styles = StyleSheet.create({
    journalDate: {
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#444',
    },
    journalPreview: {
        fontSize: 16,
        color: '#666',
    },
    journalEntryContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'pink',
        backgroundColor: '#FFD6BA',
        padding: 20,
        borderRadius: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#eee',
    }
});
