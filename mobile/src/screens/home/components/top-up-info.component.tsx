import * as React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import {Button, TextInput} from 'react-native-paper';
import BaseScreen from '../../../shared/components/base-screen.component';
import { SelectList } from 'react-native-dropdown-select-list/index';
import DropDown from "react-native-paper-dropdown";
import {useState} from "react";
import {useNavigation} from "@react-navigation/native";
import {useAppDispatch} from "../../../redux/store";
import {setCurrentCellInfo} from "../../../redux/features/airtime.slice";

const TopUpInfoComponent = () => {
    const navigation = useNavigation();
    const dispatch = useAppDispatch();
    const airtimeInfo = {
        label: '',
        cellPhoneNumber: '',
        network: '',
    }
    const mobileNetworks = [
        {
            key: 'mtn',
            value: 'MTN'
        },
        {
            key: 'vodacom',
            value: 'Vodacom'
        },
        {
            key: 'cellc',
            value: 'Cell C'
        },
        {
            key: 'telkom',
            value: 'Telkom'
        }
    ];

    const onAdd = (): void => {
        dispatch(setCurrentCellInfo(airtimeInfo));
        navigation.navigate('Beneficiaries');
    };

    return (
        <BaseScreen showHeader={false}>
            <View style={styles.container}>
                <TextInput
                    label={"Name"}
                    mode={'outlined'}
                    style={styles.textInput}
                    onChangeText={(val: string): void => {
                        airtimeInfo['label'] = val;
                    }}
                />
                <TextInput
                    label={"Cellphone Number"}
                    mode={'outlined'}
                    keyboardType='phone-pad'
                    style={[styles.textInput, { marginBottom: 15 }]}
                    onChangeText={(val: string): void => {
                        airtimeInfo['cellPhoneNumber'] = val;
                    }}
                />
                <SelectList
                    dropdownStyles={{ paddingTop: 10 }}
                    placeholder={"Network"}
                    boxStyles={{
                        marginHorizontal: 5,
                        height: 55,
                        backgroundColor: '#ffffff',
                        borderRadius: 5,
                    }}
                    setSelected={(val: any): void => {
                        airtimeInfo['network'] = val;
                    }}
                    data={mobileNetworks}
                    save="value"
                />
                {/*
                 TODO: put to store, then go to Beneficiaries list, select beneficiary, select payment method, but airtime
                */}
                <TouchableOpacity style={{ marginTop: 20, width: '60%', alignSelf: 'center' }} onPress={onAdd}>
                    <Button mode={'contained'}>Add</Button>
                </TouchableOpacity>
            </View>
        </BaseScreen>
    )
}

const styles = StyleSheet.create({
    container: {
        width: '95%',
        alignSelf: 'center',
    },
    textInput: {
        marginTop: 5,
        height: 50,
        borderTopEndRadius: 10,
        borderTopStartRadius: 10,
        borderBottomEndRadius: 10,
        borderBottomStartRadius: 10,
        borderBottomWidth: 0,
        backgroundColor: '#ffffff',
        margin: 5
    },
})
export default TopUpInfoComponent;