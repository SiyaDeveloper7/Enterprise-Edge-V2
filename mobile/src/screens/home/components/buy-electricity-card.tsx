// import * as React from 'react';
// import { View, Text } from 'react-native';
// import { Avatar, Card } from 'react-native-paper';
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { useNavigation } from '@react-navigation/native';
// import { shadowStyle } from '../../../shared/styles/styles';
// import { lightTheme } from '../../../configs/theme';
// import { useAppSelector } from "../../../redux/store";

// const leftIcon = (props: any) => <Avatar.Icon {...props} icon='bill' />
// const rightIcon = () => <MaterialCommunityIcons
//     size={30}
//     name='chevron-right'
//     style={{ color: lightTheme.colors.primary }}
//     type='Feather'
// />

// interface Props {
//     iconLeft: string;
//     iconRight: string;
//     title: string;
//     subtitle: string;
// }

// const BuyElectricityCard = () => {
//     const navigation =  useNavigation();
//     const electricityInfo = useAppSelector((state) => state.electricityReducer.currentCellInfo);
//     const onTopUp = () => {
//         console.log(electricityInfo)
//         if (electricityInfo?.label == null) {
//             navigation.navigate('TopUp');
//         } else {
//             navigation.navigate('Beneficiaries');
//         }
//     };
//     const title = () => <Text style={{ fontWeight: 'bold' }}>Electricity</Text>
//     return (
//         <View style={{ padding: 5 }}>
//             <Card onPress={onTopUp} style={[shadowStyle, { backgroundColor: '#ffffff' }]}>
//                 <Card.Title title={title()} subtitle={'Buy electricity'} left={leftIcon} right={rightIcon} />
//             </Card>
//         </View>
//     );
// }
// export default BuyElectricityCard;