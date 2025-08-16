import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import BaseScreen from "../../shared/components/base-screen.component";


const IndigentScreen = (): React.JSX.Element => {
    const navigation = useNavigation();
    useEffect(()=>{
        navigation.navigate("Indigent",{screen:'Demographics'})
        // navigation.navigate("Indigent",{screen:'SpouseInfo'})
        // navigation.navigate("Indigent",{screen:'HouseholdOccupants'})
        // navigation.navigate("Indigent",{screen:'SupportingDocuments'})
    },[])

    return (
        <BaseScreen showHeader={false}>
          
        </BaseScreen>
    );
}
export default IndigentScreen;