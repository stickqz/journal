import { Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { setSign } from '../store/slices/zodiacSlice';
import { useSelector, useDispatch } from 'react-redux';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { ZODIAC_SIGNS } from '../config';


const Horoscope = () => {
    const { sign } = useSelector((state) => state.zodiac);
    const dispatch = useDispatch();
    const { horoscope, loading: horoscopeLoading } = useSelector((state) => state.horoscope);


    const handleSignChange = (itemValue) => {
        dispatch(setSign(itemValue));
    };


    return (
        <>
            <Picker
                selectedValue={sign}
                style={styles.picker}
                onValueChange={handleSignChange}
            >
                {ZODIAC_SIGNS.map((s) => (
                    <Picker.Item  key={s} label={s.charAt(0).toUpperCase() + s.slice(1)} value={s} />
                ))}
            </Picker>

            {horoscopeLoading ? (
                <ActivityIndicator size="large" color="#007bff" />
            ) : (
                horoscope && <Text style={styles.horoscopeText}>{horoscope.prediction}</Text>
            )}
        </>
    )
}

export default Horoscope;


const styles = StyleSheet.create({
    picker: {
        height: 50,
        width: '100%',
        fontWeight: 'bold',
        marginBottom: 10,
    },
    horoscopeText: {
        textAlign: 'left',
        fontSize: 16,
        lineHeight: 24,
        color: '#555',
        marginBottom: 20,
    },
    buttonContainer: {
        marginTop: 20,
        marginBottom: 20,
    }
});