import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/types';
import { BottomTabsNavigation } from '../bottom-tabs/bottom.tabs.navigator';
import HeaderNavigation from '../header/header.navigation';
import EServicesNavigation from '../e-services/e-services.navigation';
import TopUpNavigation from '../top-up/top-up.navigation';
import BeneficiariesComponent from "../../screens/home/components/beneficiaries.component";
import GoBack from "../../shared/components/go-back";
import {lightTheme} from "../../configs/theme";
import GovPayNavigation from '../gov-pay/gov-pay.navigation';
import IndigentScreen from '../../screens/indigent/indigent.screen';
import IndigentNavigation from '../indigent/indigent.navigation';
import StatementsScreen from '../../screens/statements/statements.screen';
import StatementNavigation from '../statements/statements.navigation';

const Stack = createNativeStackNavigator<RootStackParamList>()
export default function RootNavigation(): React.JSX.Element {
    return (
        <Stack.Navigator screenOptions={{ animation: 'slide_from_right' }}>
            <Stack.Screen name='Root' component={BottomTabsNavigation} options={{ headerShown: false }} />
            <Stack.Screen
                name={'Header'}
                component={HeaderNavigation}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name={'Services'}
                component={EServicesNavigation}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name={'TopUp'}
                component={TopUpNavigation}
                options={{ headerShown: false }}
            />
             <Stack.Screen
                name={'GovPay'}
                component={GovPayNavigation}
                options={{ headerShown: false }}
            />
              <Stack.Screen
                name={'Indigent'}
                component={IndigentNavigation}
                options={{ headerShown: false }}
            />
             <Stack.Screen
                name={'Statement'}
                component={StatementNavigation}
                options={{
                    headerShown: false,
                    headerLeft: () => <GoBack />,
                    headerStyle: { backgroundColor:  lightTheme.colors.primary },
                }}
            />
            <Stack.Screen
                name={'Beneficiaries'}
                component={BeneficiariesComponent}
                options={{
                    headerShown: true,
                    headerLeft: () => <GoBack />,
                    headerStyle: { backgroundColor:  lightTheme.colors.primary },
                }}
            />
            <Stack.Screen
                name={'Success'}
                component={TopUpNavigation}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name={'IndigentIndex'}
                component={IndigentScreen}
                options={{
                    title: 'Indigent Information',
                    headerTitleStyle: {
                        color: 'white',
                        fontSize: 16,
                    },
                    headerShown: true,
                    headerLeft: () => <GoBack />,
                    headerStyle: { backgroundColor: lightTheme.colors.primary },
                }}
            />
           
        </Stack.Navigator>
    )
}