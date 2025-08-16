import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatementParamList } from "../../types/types";
import { useNavigation } from "@react-navigation/native";
import { theme } from "../../configs/theme";
import React from 'react';
import GoBack from "../../shared/components/go-back";
import BillsListScreen from "../../screens/statements/components/bills-list";
const Stack = createNativeStackNavigator<StatementParamList>();

export default function StatementNavigation(): React.JSX.Element {
    const navigation = useNavigation();
    return (
        <Stack.Navigator
            initialRouteName='BillList'
            screenOptions={{
                headerShown: true,
                headerTitleStyle: {
                    color: 'white',
                    fontSize: 16,
                },
                headerStyle: {
                    backgroundColor: theme.colors.primary,
                },
            }}
        >
            <Stack.Screen
                name='BillList'
                component={BillsListScreen}
                options={{
                    title: 'Bills List',
                    headerLeft: () => <GoBack />,
                }}
            />

        </Stack.Navigator>

    )
}