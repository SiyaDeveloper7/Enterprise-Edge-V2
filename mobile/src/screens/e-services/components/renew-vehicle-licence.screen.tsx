import * as React from 'react';
import { View, Text } from 'react-native';
import { inputContainerStyle, inputStyle, titleStyle } from '../../../shared/styles/styles';
import { TextInput } from 'react-native-paper';
import { LoadingButton } from '../../../shared/components/loading-button';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const RenewVehicleLicenceScreen = () => {
    const navigation = useNavigation();
    const [details, setDetails] = useState({
        firstName: '',
        lastname: '',
        idNumber: '',
        registrationNumber: ''
    });

    const renew = (): void => {
        const valid: boolean = !Object.values(details).some((value: string): boolean => value === '');
        if (!valid) {
            console.log('please enter all fields')
        } else {
            navigation.navigate('GovPay', {
                screen: 'HandlePayment', params: {
                    data: {
                        amount: 4000,
                        name: 'Ezile',
                        reference: 'ref',
                        email: 'ezilemdodana@gmail.com',
                        itemName: 'Vehicle licence renew'
                    }
                }
            });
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
                    mode='outlined'
                    label={'Registration Number *'}
                    placeholder={'Enter Reg. Number'}
                    value={details.registrationNumber}
                    onChangeText={(text: string) => {setDetails({...details, registrationNumber: text})}}
                    style={{...inputStyle}}
                />
            </View>
            <View style={{...inputContainerStyle}}>
                <TextInput
                    editable={false}
                    mode='outlined'
                    label={'Amount *'}
                    value={'R 4000'}
                    style={{...inputStyle}}
                />
            </View>
            <LoadingButton  callback={() => {renew()}} label={'Save'} />
        </View>
    );
}
export default RenewVehicleLicenceScreen;
