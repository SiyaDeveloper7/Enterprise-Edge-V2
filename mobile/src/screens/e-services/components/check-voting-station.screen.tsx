import * as React from 'react';
import { View, Text } from 'react-native';
import {inputContainerStyle, inputStyle, titleStyle} from "../../../shared/styles/styles";
import {TextInput} from "react-native-paper";
import {useNavigation} from "@react-navigation/native";
import {useState} from "react";
import {LoadingButton} from "../../../shared/components/loading-button";

const CheckVotingStationScreen = () => {
    const navigation = useNavigation();
    const [details, setDetails] = useState({
        idNumber: '',
    });

    const votingStations = ['Nkabinde Primary School', 'Customer Care Centre Kwa-Thema'];
    const checkStation = () => {
        if (details.idNumber === '') {

        } else {
            const i: number = Math.floor(Math.random() * 2);
            navigation.navigate('Success', { screen: 'Done', params: { message: 'You re registered to vote on ' + votingStations[i] }})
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
            <LoadingButton  callback={() => {checkStation()}} label={'Check'} />
        </View>
    )
}
export default CheckVotingStationScreen;
