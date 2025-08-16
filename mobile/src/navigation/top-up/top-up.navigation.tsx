import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TopUpParamList } from '../../types/types';
import { lightTheme } from '../../configs/theme';
import GoBack from '../../shared/components/go-back';
import TopUpInfoComponent from '../../screens/home/components/top-up-info.component';
import BeneficiariesComponent from "../../screens/home/components/beneficiaries.component";
import SuccessComponent from "../../shared/components/success.component";
import WebViewScreen from "../../screens/e-services/view-e-service/web-view/web-view.screen";

const Stack = createNativeStackNavigator<TopUpParamList>();

const TopUpNavigation = () => {
    return (
        <Stack.Navigator
            initialRouteName='ToUpInfo'
            screenOptions={{
                headerShown: true,
                headerTitleStyle: {
                    color: 'white',
                    fontSize: 16,
                },
                headerStyle: {
                    backgroundColor: lightTheme.colors.secondary,
                },
            }}
        >
            <Stack.Screen
                name='ToUpInfo'
                component={TopUpInfoComponent}
                options={{
                    title: 'Mobile',
                    headerShown: true,
                    headerStyle: {
                        backgroundColor: lightTheme.colors.primary,
                    },
                    headerLeft: () => <GoBack/>
                }}
            />
            <Stack.Screen
                name='BeneficiaryInfo'
                component={BeneficiariesComponent}
                options={{
                    title: 'Mobile Numbers',
                    headerShown: true,
                    headerStyle: {
                        backgroundColor: lightTheme.colors.primary,
                    },
                    headerLeft: () => <GoBack/>
                }}
            />
            <Stack.Screen
                name='Done'
                component={SuccessComponent}
                options={{
                    headerShown: false
                }}
            />
        </Stack.Navigator>
    );
}
export default TopUpNavigation;