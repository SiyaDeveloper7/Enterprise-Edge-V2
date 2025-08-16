import * as React from 'react';
import { View, Text } from 'react-native';
import { inputContainerStyle, inputStyle, titleStyle } from '../../../shared/styles/styles';
import { TextInput } from 'react-native-paper';
import { LoadingButton } from '../../../shared/components/loading-button';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const RegisterToVoteScreen = () => {
    const navigation = useNavigation();
    const [details, setDetails] = useState({
        firstName: '',
        lastname: '',
        idNumber: '',
        postalCode: ''
    });

    const generateRandomReference = () => {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';

        let reference = '';

        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * letters.length);
            reference += letters[randomIndex];
        }

        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            reference += numbers[randomIndex];
        }
        reference = reference.split('').sort(() => Math.random() - 0.5).join('');

        return reference;
    }
    const register = () => {
        const valid: boolean = !Object.values(details).some((value: string): boolean => value === '');
        if (!valid) {
            console.log('please enter all fields')
        } else {
            const reference: string = generateRandomReference();
            navigation.navigate('Success', { screen: 'Done', params: { message: 'You have successfully registered to vote, here is your reference number #' + reference }});
        }
    };
    return (
        <View style={{ marginBottom: 10, padding: 10 }}>

            {/* Heading */}
            <Text style={{ ...titleStyle }}>Biographic Information</Text>

            {/* Firstname */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'First Name *'}
                    placeholder={'Enter first name'}
                    value={details.firstName}
                    onChangeText={(text: string) => {setDetails({...details, firstName: text})}}
                    style={{...inputStyle}}
                />
            </View>

            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'Last Name *'}
                    placeholder={'Enter last name'}
                    value={details.lastname}
                    onChangeText={(text: string) => {setDetails({...details, lastname: text})}}
                    style={{...inputStyle}}
                />
            </View>

            <View style={{...inputContainerStyle}}>
                <TextInput
                    keyboardType={'numeric'}
                    mode='outlined'
                    label={'ID Number *'}
                    placeholder={'Enter ID number'}
                    value={details.idNumber}
                    onChangeText={(text: string) => {setDetails({...details, idNumber: text})}}
                    style={{...inputStyle}}
                />
            </View>
            <View style={{...inputContainerStyle}}>
                <TextInput
                    keyboardType={'numeric'}
                    mode='outlined'
                    label={'Postal Code *'}
                    placeholder={'Enter postal code'}
                    value={details.postalCode}
                    onChangeText={(text: string) => {setDetails({...details, postalCode: text})}}
                    style={{...inputStyle}}
                />
            </View>
            <LoadingButton  callback={() => {register()}} label={'Register'} />
        </View>
    )
}
export default RegisterToVoteScreen;
