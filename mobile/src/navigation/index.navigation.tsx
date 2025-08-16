import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './root/root.navigation';

export default function IndexNavigation(): React.JSX.Element {
    return (
        <NavigationContainer>
            <RootNavigation />
        </NavigationContainer>
    );
};