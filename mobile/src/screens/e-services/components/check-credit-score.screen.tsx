import * as React from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { inputContainerStyle, inputStyle, titleStyle } from '../../../shared/styles/styles';
import { TextInput } from 'react-native-paper';
import { LoadingButton } from '../../../shared/components/loading-button';

const CheckCreditScoreScreen = () => {
    const navigation = useNavigation();
    const [details, setDetails] = useState({
        idNumber: '',
    });

    const checkCredit = () => {
        if (details.idNumber === '') {

        } else {
            navigation.navigate('Success', { screen: 'Done', params: { message: 'Credit Score: 630 - Good ' }})
        }
    }

    return (
        <View style={{ marginBottom: 10, padding: 10 }}>

            {/* Heading */}
            <Text style={{ ...titleStyle }}>Please Enter Your ID Number</Text>

            {/* Firstname */}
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
            <LoadingButton  callback={() => {checkCredit()}} label={'Check'} />
        </View>
    )
}
export default CheckCreditScoreScreen;
