import * as React from 'react';
import { View, Text } from 'react-native';
import { Avatar, Card } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { shadowStyle } from '../../../shared/styles/styles';
import { lightTheme } from '../../../configs/theme';
import { useAppSelector } from "../../../redux/store";

const leftIcon = (props: any) => <Avatar.Icon {...props} icon='cellphone-text' />
const rightIcon = () => <MaterialCommunityIcons
    size={30}
    name='chevron-right'
    style={{ color: lightTheme.colors.primary }}
    type='Feather'
/>

interface Props {
    iconLeft: string;
    iconRight: string;
    title: string;
    subtitle: string;
}

const TopUpCardCard = () => {
    const navigation =  useNavigation();
    const airtimeInfo = useAppSelector((state) => state.airtimeReducer.currentCellInfo);
    const onTopUp = () => {
        console.log(airtimeInfo)
        if (airtimeInfo?.label == null) {
            navigation.navigate('TopUp');
        } else {
            navigation.navigate('Beneficiaries');
        }
    };
    const title = () => <Text style={{ fontWeight: 'bold' }}>Mobile</Text>
    return (
        <View style={{ padding: 5 }}>
            <Card onPress={onTopUp} style={[shadowStyle, { backgroundColor: '#ffffff' }]}>
                <Card.Title title={title()} subtitle={'Top up airtime or data'} left={leftIcon} right={rightIcon} />
            </Card>
        </View>
    );
}
export default TopUpCardCard;