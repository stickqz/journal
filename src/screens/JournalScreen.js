import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { saveJournal, deleteJournal } from '../store/slices/journalSlice';
import { formatDate } from '../utils';


const JournalScreen = ({ route }) => {
    const { journalId: jid } = route.params;
    const dispatch = useDispatch();
    const { sign } = useSelector((state) => state.zodiac);
    const existing = useSelector((state) =>
        state.journals.entries.find((e) => e.key === jid)
    );

    const [entry, setEntry] = useState(existing ? existing.entry : '');
    const [saveStatus, setSaveStatus] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
            if (existing?.entry.trim() === entry.trim()) return;

            const key = jid.startsWith('journal_') ? jid : `journal_${sign}_${jid}`;

            setSaveStatus('Saving...');
            dispatch(saveJournal({ key, entry }))
                .unwrap()
                .then(() => {
                    setSaveStatus('Saved');
                    setTimeout(() => setSaveStatus(''), 2000);
                })
                .catch(() => setSaveStatus('Error'));
        }, 1000);

        return () => clearTimeout(handler);
    }, [entry, dispatch, jid, sign, existing]);

    const displayDate = new Date(parseInt(jid.split('_').pop() || jid));

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{formatDate(displayDate, { year: true })}</Text>
                {saveStatus ? <Text style={styles.saveStatus}>{saveStatus}</Text> : null}
            </View>
            <TextInput
                style={styles.input}
                multiline
                placeholder="Write your thoughts for the..."
                value={entry}
                onChangeText={setEntry}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#FFF2EB',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#4F200D',
    },
    saveStatus: {
        fontSize: 14,
        color: '#666',
        fontStyle: 'italic',
    },
    input: {
        flex: 1/2,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#FFDCDC',
        padding: 15,
        fontSize: 16,
        textAlignVertical: 'top',
        borderRadius: 10,
        lineHeight: 24,
    },
});

export default JournalScreen;
