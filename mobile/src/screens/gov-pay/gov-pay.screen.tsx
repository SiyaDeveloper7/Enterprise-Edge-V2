import React from 'react';
import BaseScreen from '../../shared/components/base-screen.component';
import { GovPayCardModel } from '../../models/gov-pay-card.model';
import { GovPayData, GovPayProvinces } from '../../data/gov-pay.data';
import { useNavigation } from '@react-navigation/native';
import CardList from './components/card-list.component';
import { FloatingActionButton } from '../../shared/components/fab';

const GovPayScreen = (): React.JSX.Element => {
    const navigation = useNavigation();
    const govPayData: GovPayCardModel[] = GovPayData;

    return (
        <BaseScreen showHeader={true}>
            <CardList data={govPayData} onPressCallBack={()=>{ navigation.navigate('GovPay', { screen: 'SecondLevelCards',params: { data: GovPayProvinces } })}}/>
            <FloatingActionButton />
        </BaseScreen>
    );
}
export default GovPayScreen;