import React from 'react';
import { FloatingAction, IActionProps } from 'react-native-floating-action';
import { View, StyleSheet } from "react-native";
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../../configs/theme';
import { useAppSelector } from '../../redux/store';

export const FloatingActionButton = (): React.JSX.Element => {

  const navigation = useNavigation();
  const airtimeInfo = useAppSelector((state) => state.airtimeReducer.currentCellInfo);

  return (
    <View style={styles.fab}>
      <FloatingAction
        animated={true}
        actions={fabActions}
        color={theme.colors.primary}
        distanceToEdge={10}
        onPressItem={(action) => {
          switch (action) {
            case 'Airtime/Data':
              if (airtimeInfo?.label == null) navigation.navigate('TopUp');
              else navigation.navigate('Beneficiaries');
              break;
            case 'Incidents':
              navigation.navigate('Services', { screen: 'Incidents', params:{} })
              break;
            case 'Indigent':
              navigation.navigate('IndigentIndex')
              break;
            default:
              break;
          }
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 10,
    bottom: 220,
  },
  icon: {
    fontSize: 23,
    color: '#fff'
  }
});

const fabActions: IActionProps[] = [
  {
    color: theme.colors.primary,
    icon: <MaterialIcons name="wheelchair-pickup" style={styles.icon} />,
    name: 'Indigent',
    animated: true,
    text: 'Indigent'
  },
  {
    color: theme.colors.primary,
    icon: <MaterialCommunityIcons name="cellphone" style={styles.icon} />,
    name: 'Airtime/Data',
    animated: true,
    text: 'Airtime/Data'
  },
  {
    color: theme.colors.primary,
    icon: <MaterialIcons name="report-problem" style={styles.icon} />,
    name: 'Incidents',
    animated: true,
    text: 'Incidents'
  }
];
