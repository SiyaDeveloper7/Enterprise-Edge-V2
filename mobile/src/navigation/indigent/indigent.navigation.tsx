import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { IndigentParamList } from "../../types/types";
import { useNavigation } from "@react-navigation/native";
import { lightTheme } from "../../configs/theme";
import { IndigentDemographics } from "../../screens/indigent/demographics/demographics";
import React from "react";
import { SpouseInfo } from "../../screens/indigent/spouse-info/spouse-information";
import HouseHoldOccupants from "../../screens/indigent/house-hold-occupants/house-hold-coccupants";
import SupportingDocuments from "../../screens/indigent/supporting-documents/supporting-documents";

const Stack = createNativeStackNavigator<IndigentParamList>();

export default function IndigentNavigation(): React.JSX.Element {
    const navigation = useNavigation();
    return (
        <Stack.Navigator
            initialRouteName='Demographics'
            screenOptions={{
                headerShown: true,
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
                name='Demographics'
                component={IndigentDemographics}
                options={{
                    title: 'Biographic info',
                    headerLeft: () => <></>,
                }}
            />
            <Stack.Screen
                name='SpouseInfo'
                component={SpouseInfo}
                options={{
                    
                    title: 'Spouse Information',
                    headerLeft: () => <></>,
                }}
            />

            <Stack.Screen
                name='HouseholdOccupants'
                component={HouseHoldOccupants}
                options={{
                    title: 'Household Occupants Information',
                    headerLeft: () => <></>,
                }}
            />
            <Stack.Screen
                name='SupportingDocuments'
                component={SupportingDocuments}
                options={{
                    title: 'Upload Supporting Documents',
                    headerLeft: () => <></>,
                }}
            />
        </Stack.Navigator>
    );
}