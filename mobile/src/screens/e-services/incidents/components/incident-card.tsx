import React from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { customCard, shadowStyle } from '../../../../shared/styles/styles';
import { FontAwesome, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { GetIncidentDto, IncidentStatusEnum } from '../../../../app/core/openapi';
import { theme } from '../../../../configs/theme';
import { Text } from 'react-native-paper';
import { renderDate } from '../../../../shared/utils/utils';
import { resolveStatusColor } from '../helpers/helper';

type Props = {
  incident: GetIncidentDto;
  callback: (incident: GetIncidentDto) => void
};

export const IncidentCard = ({ incident, callback }: Props) => {
  const { status, reference, subregion, description, created_at } = incident;
  return (
    <TouchableOpacity
      style={{ ...styles.container, ...customCard('row', '98%') }}
      onPress={() => callback(incident)}
    >
      <View style={styles.minContainer}>
        {status === IncidentStatusEnum.New && <MaterialIcons name="report-problem" size={30} color="#FF0000" />}
        {status === IncidentStatusEnum.InProgress && <FontAwesome name="hourglass-1" size={30} color="#FFBF00" />}
        {/* { status === IncidentStatusEnum.Closed && <Ionicons name="checkmark-circle-outline" size={30} color="#008000" /> } */}
        {status === IncidentStatusEnum.Closed && <Ionicons name="close-circle-outline" size={30} color="#008000" />}
      </View>
      <View style={styles.infoContainer}>
        <Text variant='labelLarge'>{reference}</Text>
        <View style={styles.iconTextContainer}>
          <MaterialCommunityIcons name="office-building-outline" style={styles.icon} />
          <Text variant='labelMedium'>{subregion?.name}</Text>
        </View>
        <View style={styles.iconTextContainer}>
          <MaterialCommunityIcons name="calendar" style={styles.icon} />
          <Text variant='labelMedium'>{renderDate(created_at)}</Text>
        </View>
        <Text variant='bodySmall' style={{ marginTop: 10 }}>{description.length > 50 ? description + '...' : description}</Text>
      </View>
      <View style={{ ...styles.statusContainer, backgroundColor: resolveStatusColor(status) }}>
        <Text variant='labelLarge' style={{ color: '#fff' }}>{status}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    ...shadowStyle,
    width: '100%',
    marginHorizontal: 5,
    marginVertical: 5
  },
  minContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  infoContainer: {
    flexDirection: 'column',
    padding: 5,
    paddingLeft: 10
  },
  statusContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20
  },
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginVertical: 2
  },
  icon: {
    fontSize: 14,
    color: theme.colors.primary
  }
});