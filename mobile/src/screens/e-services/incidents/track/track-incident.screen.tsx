import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { EServicesParamList } from '../../../../types/types';
import { useGetIncidentByIdQuery } from '../../../../api/incident.api';
import BaseScreen from '../../../../shared/components/base-screen.component';
import { Text } from 'react-native-paper';
import { theme } from '../../../../configs/theme';
import { Entypo, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { resolveStatusColor } from '../helpers/helper';
import { GetUploadDto, IncidentStatusEnum } from '../../../../app/core/openapi';
import { renderDate } from '../../../../shared/utils/utils';
import MapView, { Marker, PROVIDER_DEFAULT, Region } from 'react-native-maps';
import { Image } from 'expo-image';
import { customCard, shadowStyle } from '../../../../shared/styles/styles';

type Props = NativeStackScreenProps<EServicesParamList, 'TrackIncident'>;

export const TrackIncidentReportScreen = ({ route, navigation }: Props) => {
  const { incidentId } = route.params;
  const { data } = useGetIncidentByIdQuery({ id: incidentId }, { skip: !incidentId });
  const mapRef: React.RefObject<MapView> = useRef<MapView>(null);

  React.useEffect(() => {
    const initialRegion: Region = {
      latitude: data?.coordinates.latitude as number,
      longitude: data?.coordinates.longitude as number,
      latitudeDelta: 0.0022,
      longitudeDelta: 0.005
    };
    mapRef.current?.animateToRegion(initialRegion);
  }, [data]);

  return (
    <BaseScreen shouldBeLoggedIn={true} showHeader={true}>
      <View style={{ ...styles.statusContainer, backgroundColor: resolveStatusColor(data?.status as IncidentStatusEnum) }}>
        <Text variant='labelLarge' style={{ color: '#fff' }}>{data?.status}</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.iconTextContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Entypo name="chevron-small-left" size={35} color={theme.colors.primary} />
          </TouchableOpacity>
          <Text variant='headlineSmall'>Incident Report</Text>
        </View>
        <Text variant='titleMedium' style={{ marginTop: 5, marginBottom: 10 }}>Reference: {data?.reference}</Text>
        <View style={styles.iconTextContainer}>
          <MaterialCommunityIcons name="office-building-outline" style={styles.icon} />
          <Text variant='bodyMedium'>{data?.subregion?.name}</Text>
        </View>
        <View style={styles.iconTextContainer}>
          <Octicons name="location" style={styles.icon} />
          <Text variant='bodyMedium'>{data?.coordinates?.latitude}, {data?.coordinates?.longitude}</Text>
        </View>
        <View style={styles.iconTextContainer}>
          <MaterialCommunityIcons name="calendar" style={styles.icon} />
          <Text variant='bodyMedium'>{renderDate(data?.created_at as string)}</Text>
        </View>
        <Text variant='titleLarge' style={{ marginTop: 10 }}>Description</Text>
        <Text variant='bodyMedium'>{data?.description}</Text>

        {/* Map */}
        {/* <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_DEFAULT}
          loadingEnabled={true}
          scrollEnabled={false}
        >
          <Marker coordinate={data?.coordinates ?? { latitude: 0, longitude: 0 }} />
        </MapView> */}
        {data?.uploads && data?.uploads.length > 0 && <Text variant='titleLarge' style={{ marginTop: 20 }}>Images</Text>}
        <View style={styles.imagesContainer}>
          {data?.uploads?.map((upload: GetUploadDto) => (
            <View key={upload.id} style={styles.imageCard}>
              <Image
                source={{ uri: upload.url }}
                style={styles.image}
                contentFit='cover'
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </BaseScreen>
  );
};

const styles = StyleSheet.create({
  iconTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginVertical: 2
  },
  icon: {
    fontSize: 16,
    color: theme.colors.primary
  },
  statusContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20
  },
  map: {
    width: '100%',
    height: 250,
    marginTop: 25,
    borderRadius: 10
  },
  imagesContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 15,
    columnGap: 14,
    padding: 5,
    paddingTop: 10,
    marginBottom: 300
},
  imageCard: {
    justifyContent: 'center',
    alignItems: 'center',
    ...customCard('row', '48%', 180),
    padding: 0,
    ...shadowStyle
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: 10
  },
});
