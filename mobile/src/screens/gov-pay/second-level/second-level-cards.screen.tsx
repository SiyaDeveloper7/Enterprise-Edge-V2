import React from "react";
import { GovPayCardModel } from "../../../models/gov-pay-card.model";
import BaseScreen from "../../../shared/components/base-screen.component";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { GovPayParamList } from "../../../types/types";
import { useNavigation } from "@react-navigation/native";
import CardList from "../components/card-list.component";

type Props = NativeStackScreenProps<GovPayParamList, 'SecondLevelCards'>;;
const SecondLevelCardsScreen = ({ route }: Props): React.JSX.Element => {
    const navigation = useNavigation();
    const [govPayData, setGovPayData] = React.useState<GovPayCardModel[]>(route.params.data);

    const back =()=>{
        navigation.goBack();
    }
    const  onPressCallBack=(item:GovPayCardModel)=>{
        if(!item.isSideBySide){
            navigation.navigate('GovPay', { screen: 'PayBill',params: { data: item } });
            return;
        }
        setGovPayData(item.list!)
    }

    return (
        <BaseScreen showHeader={true}>
            <CardList data={govPayData} onPressCallBack={ onPressCallBack} goBack={back}/>
        </BaseScreen>
    );
}
export default SecondLevelCardsScreen;