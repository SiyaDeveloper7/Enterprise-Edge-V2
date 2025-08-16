import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { GovPayParamList } from "../../types/types";
import { lightTheme, theme } from "../../configs/theme";
import SecondLevelCardsScreen from "../../screens/gov-pay/second-level/second-level-cards.screen";
import PayBillScreen from "../../screens/gov-pay/pay-bill/pay-bill.screen";
import GoBack from "../../shared/components/go-back";
import React from "react";
import Confirmation from "../../screens/gov-pay/confirmation/confirmation";
import HandlePaymentScreen from "../../screens/gov-pay/handle-payment/handle-payment-screen";
import {Button} from "react-native-paper";
import {TouchableOpacity} from "react-native";
import {useNavigation} from "@react-navigation/native";

const Stack = createNativeStackNavigator<GovPayParamList>();

export default function GovPayNavigation (): React.JSX.Element {
    const navigation = useNavigation();
    const generateRandomReference = () => {
        const letters = 'ABCDEFGHTUVWXYZ';
        const numbers = '012345';

        let reference = '';

        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * letters.length);
            reference += letters[randomIndex];
        }

        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            reference += numbers[randomIndex];
        }
        reference = 'PAYMNT-' + reference.split('').sort(() => Math.random() - 0.5).join('');

        return reference;
    }
    return (
        <Stack.Navigator
            initialRouteName='SecondLevelCards'
            screenOptions={{
                headerShown: false,
                headerTitleStyle: {
                    color: 'white',
                    fontSize: 16,
                },
                headerStyle: {
                    backgroundColor: lightTheme.colors.primary,
                },
            }}
        >
            <Stack.Screen
                name='SecondLevelCards'
                component={SecondLevelCardsScreen}
                options={{
                    title: 'SecondLevelCardsScreen',
                    // headerLeft: () => <GoBack />,
                }}
            />
               <Stack.Screen
                name='PayBill'
                component={PayBillScreen}
                options={{
                    title: 'PayBillScreen',
                     headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='Confirmation'
                component={Confirmation}
                options={{
                    title: 'Confirmation',
                    headerLeft: () => <GoBack />,
                }}
            />
             <Stack.Screen
                name='HandlePayment'
                component={HandlePaymentScreen}
                options={{
                    title: 'Make payment',
                    headerLeft: () => <></>,
                    headerRight: () =>
                        <TouchableOpacity onPress={() => {
                            navigation.navigate('Success', { screen: 'Done', params: { message: 'Payment Completed Successfully. Here is the Payment Ref#' + generateRandomReference() }});
                        }}>
                            <Button mode={'contained'}>Done</Button>
                        </TouchableOpacity>
                }}
            />
        </Stack.Navigator>
    );
}
