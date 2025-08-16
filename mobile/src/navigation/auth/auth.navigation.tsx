import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { LoginScreen } from '../../screens/auth/login.screen';

const Stack = createNativeStackNavigator();
export const AuthNavigation = (): React.JSX.Element => {
    return (
        <Stack.Navigator initialRouteName='Login'>
            <Stack.Screen name='Login' component={LoginScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
    );
};