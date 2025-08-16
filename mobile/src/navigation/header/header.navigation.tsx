import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HeaderParamList} from '../../types/types';
import {lightTheme} from '../../configs/theme';

import AccountScreen from '../../screens/profile/account/account.screen';
import NotificationsScreen from "../../screens/notifications/notifications.screen";
import React from "react";
import {useNavigation} from "@react-navigation/native";
import GoBack from "../../shared/components/go-back";
import { ProfileScreen } from '../../screens/profile/profile.screen';


const Stack = createNativeStackNavigator<HeaderParamList>();
const HeaderNavigation = () => {
    const navigation = useNavigation();
    return (
        <Stack.Navigator
            initialRouteName='MainProfile'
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
                name='MainProfile'
                component={ProfileScreen}
                options={{
                    title: 'Profile',
                    headerShown: true,
                    headerStyle: {
                        backgroundColor: lightTheme.colors.primary,
                    },
                    headerLeft: () => <GoBack/>
                }}
            />
            <Stack.Screen
                name="Account"
                component={AccountScreen}
                options={{
                    title: 'Account',
                    headerShown: true,
                    headerStyle: {
                        backgroundColor: lightTheme.colors.primary,
                    },
                    headerLeft: () => <GoBack/>
                }}
            />
            <Stack.Screen
                name="Notifications"
                component={NotificationsScreen}
                options={{
                    title: 'Notifications',
                    headerShown: true,
                    headerStyle: {
                        backgroundColor: lightTheme.colors.primary,
                    },
                    headerLeft: () => <GoBack/>
                }}
            />
        </Stack.Navigator>
    );
};
export default HeaderNavigation;
