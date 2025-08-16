import * as React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import BaseScreen from '../../../shared/components/base-screen.component';
import { useAppSelector } from "../../../redux/store";
import { selectCurrentAirtimeInfo } from "../../../redux/features/airtime.slice";
import {Avatar, Button, Card, Dialog, Paragraph, TextInput} from "react-native-paper";
import { shadowStyle } from "../../../shared/styles/styles";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { lightTheme } from "../../../configs/theme";
import { useNavigation } from "@react-navigation/native";
import {useState} from "react";
import {SelectList} from "react-native-dropdown-select-list";

const leftIcon = (props: any) => <Avatar.Icon {...props} icon='account' />
const rightIcon = () => <MaterialCommunityIcons
    size={30}
    name='chevron-right'
    style={{ color: lightTheme.colors.primary }}
    type='Feather'
/>

const AirtimeBeneficiaries = () => {
    const navigation = useNavigation();
    const airtimeInfo = useAppSelector((state) => selectCurrentAirtimeInfo(state));
    const [promptAmount, setPromptAmount] = useState<boolean>(false);


    const onNew = () => {
        navigation.navigate('TopUp');
    };

    const onBenClicked = () => {
        setPromptAmount(true);
    };

    const handleClose = () => {
        setPromptAmount(false);
    };

    return (
        <BaseScreen showHeader={false}>
            <View style={{ padding: 5 }}>
                <Card style={[shadowStyle, { backgroundColor: '#ffffff' }]} onPress={onBenClicked}>
                    <Card.Title title={ airtimeInfo?.label } subtitle={ airtimeInfo?.cellPhoneNumber } left={leftIcon} right={rightIcon} />
                </Card>
            </View>

            <TouchableOpacity style={styles.fab} onPress={onNew}>
                <MaterialCommunityIcons size={40} name={'plus'} color={'#ffffff'} />
            </TouchableOpacity>
            <PromptAmount isVisible={promptAmount} handleClose={handleClose} />
        </BaseScreen>
    )
}

const styles = StyleSheet.create({
    fab: {
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        width: 60,
        height: 60,
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: lightTheme.colors.primary,
        borderRadius: 100,
    },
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
});

interface Props {
    isVisible: boolean;
    handleClose: () => void;
}
const PromptAmount = (props: Props) => {
    const navigation = useNavigation();
    const { isVisible, handleClose } = props;

    const paymentMethods = [
        {
            key: 'wallet',
            value: 'My Wallet'
        },
        {
            key: 'card',
            value: 'Bank Card'
        },
    ];

    const paymentInfo = {
        amount: '',
        paymentMethod: '',
    }

    const onDone = () => {
        console.log(paymentInfo)
        if (paymentInfo.paymentMethod === 'My Wallet') {
            navigation.navigate('Success', { screen: 'Done', params: { message: 'Airtime bought successfully...' }});
        } else {
            if (paymentInfo.paymentMethod === 'Bank Card') {
                /**
                 * TODO: Navigate to payment
                 */
                navigation.navigate('GovPay', { screen: 'HandlePayment', params: {
                    data: {
                        amount: paymentInfo.amount,
                        name: 'Ezile',
                        reference: 'ref',
                        email: 'ezilemdodana@gmail.com',
                        itemName: 'Airtime'
                    }
                    }})
            }
        }
    };
    return (
        <Dialog
            visible={isVisible}
            onDismiss={handleClose}
            style={{ backgroundColor: "#fff" }}
        >
            <Dialog.Title style={{ fontSize: 20, paddingBottom: 5 }}>
                Please fill in
            </Dialog.Title>

            <Dialog.Content>
                <SelectList
                    dropdownStyles={{ paddingTop: 10 }}
                    placeholder={"Payment Method"}
                    boxStyles={{
                        marginHorizontal: 5,
                        height: 55,
                        backgroundColor: '#ffffff',
                        borderRadius: 5,
                    }}
                    setSelected={(val: any): void => {
                        paymentInfo['paymentMethod'] = val;
                    }}
                    data={paymentMethods}
                    save="value"
                />

                <TextInput
                    label={"Amount"}
                    mode={'outlined'}
                    style={styles.textInput}
                    keyboardType={'numeric'}
                    onChangeText={(val: string): void => {
                        paymentInfo['amount'] = val;
                    }}
                />
            </Dialog.Content>
            <Dialog.Actions>
                <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                    <Button onPress={handleClose}>Cancel</Button>
                    <Button
                        onPress={onDone}
                        uppercase={true}
                    >
                        OK
                    </Button>
                </View>
            </Dialog.Actions>
        </Dialog>
    )
}
export default AirtimeBeneficiaries;