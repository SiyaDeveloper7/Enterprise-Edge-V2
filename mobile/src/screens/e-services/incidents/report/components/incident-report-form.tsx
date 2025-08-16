import React, { useRef } from 'react'
import { StyleSheet, Text, View } from 'react-native';
import { Divider, List, TextInput } from 'react-native-paper';
import { errorTextStyle, inputContainerStyle, titleStyle } from '../../../../../shared/styles/styles';
import { IncidentReportFormDto } from '../models/incident-report-form.dto';
import { IncidentReportFormEnum } from '../enums/incident-report-form.enum';
import { validateIncidentReportForm } from '../helpers/helper';
import { useGetSubregionsQuery } from '../../../../../api/general.api';
import { GetSubregionDto } from '../../../../../app/core/openapi';
import MapView, { LatLng, MapPressEvent, Marker, PROVIDER_DEFAULT, Region } from 'react-native-maps';
import * as Location from 'expo-location';

type Props = {
    incidentForm: IncidentReportFormDto,
    setIncidentForm: React.Dispatch<React.SetStateAction<IncidentReportFormDto>>,
    searchSubregion: string,
    setSearchSubregion: React.Dispatch<React.SetStateAction<string>>
    coordinates: LatLng,
    setCoordinates: React.Dispatch<React.SetStateAction<LatLng>>
};

export const IncidentReportForm = ({ incidentForm, setIncidentForm, searchSubregion, setSearchSubregion, coordinates, setCoordinates }: Props) => {

    const { data: subregions, refetch: refetchSubregions } = useGetSubregionsQuery(searchSubregion);
    const mapRef: React.RefObject<MapView> = useRef<MapView>(null);
    const [showSubregionList, setShowSubregionList] = React.useState<boolean>(false);
    const [subregionList, setSubregionList] = React.useState<GetSubregionDto[]>([]);

    const handleSubregionSearch = async (text: string) => {
        setSearchSubregion(text);
        if (text.length < 3) {
            setSubregionList([]);
            setShowSubregionList(false);
            return;
        };
        await refetchSubregions();
        setSubregionList(subregions as GetSubregionDto[]);
        setShowSubregionList(true);
    };

    const handleSubregionSelect = (subregion: GetSubregionDto): void => {
        setSearchSubregion(subregion.name);
        setIncidentForm({
            ...incidentForm,
            subregionId: {
                value: subregion.id,
                error: null
            }
        });
        setShowSubregionList(false);
    };

    const handleMapReady = async (): Promise<void> => {
        const location: Location.LocationObject = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;
        setCoordinates({ latitude, longitude });
        const initialRegion: Region = {
            latitude,
            longitude,
            latitudeDelta: 0.0022,
            longitudeDelta: 0.005
        };
        mapRef.current?.animateToRegion(initialRegion);
    };

    const handleMapTap = ({ nativeEvent }: MapPressEvent): void => {
        const { latitude, longitude } = nativeEvent.coordinate;
        setCoordinates({ latitude, longitude });
        const region: Region = {
            latitude,
            longitude,
            latitudeDelta: 0.0022,
            longitudeDelta: 0.005
        };
        mapRef.current?.animateToRegion(region);
    }

    return (
        <View style={{ marginBottom: 10 }}>

            {/* Heading */}
            <Text style={{ ...titleStyle }}>Incident Information</Text>

            {/* Location */}
            {/* <View style={{ ...inputContainerStyle }}>
                <TextInput
                    mode='outlined'
                    multiline={true}
                    label={'Incident Location *'}
                    placeholder={'Enter incident location'}
                    value={incidentForm.location.value}
                    error={incidentForm.location.error ? true : false}
                    onChangeText={(value) => setIncidentForm({ ...incidentForm, location: { value, error: validateIncidentReportForm(value, IncidentReportFormEnum.LOCATION) } })}
                    onBlur={() => setIncidentForm({ ...incidentForm, location: { value: incidentForm.location.value, error: validateIncidentReportForm(incidentForm.location.value, IncidentReportFormEnum.LOCATION) } })}
                />
                {incidentForm.location.error && <Text style={{ ...errorTextStyle }}>{incidentForm.location.error}</Text>}
            </View> */}

            {/* Description */}
            <View style={{ ...inputContainerStyle }}>
                <TextInput
                    mode='outlined'
                    multiline={true}
                    label={'Incident Description *'}
                    placeholder={'Enter incident description'}
                    value={incidentForm.description.value}
                    error={incidentForm.description.error ? true : false}
                    onChangeText={(value) => setIncidentForm({ ...incidentForm, description: { value, error: validateIncidentReportForm(value, IncidentReportFormEnum.DESCRIPTION) } })}
                    onBlur={() => setIncidentForm({ ...incidentForm, description: { value: incidentForm.description.value, error: validateIncidentReportForm(incidentForm.description.value, IncidentReportFormEnum.DESCRIPTION) } })}
                />
                {incidentForm.description.error && <Text style={{ ...errorTextStyle }}>{incidentForm.description.error}</Text>}
            </View>

            {/* Sub-Region */}
            <View style={{ ...inputContainerStyle }}>
                <TextInput
                    label="Sub-Region"
                    value={searchSubregion}
                    mode='outlined'
                    placeholder='Enter sub-region name'
                    onChangeText={(value) => handleSubregionSearch(value)}
                />
                {
                    showSubregionList &&
                    <List.Section>
                        {
                            subregionList && subregionList.slice(0, 3).map((subregion: GetSubregionDto) => (
                                <View key={subregion.id}>
                                    <List.Item
                                        title={subregion.name}
                                        onPress={() => handleSubregionSelect(subregion)}
                                    />
                                    <Divider style={{ backgroundColor: '#808080' }} />
                                </View>
                            ))
                        }
                    </List.Section>
                }
            </View>

            {/* Map */}
            <MapView
                ref={mapRef}
                style={styles.map}
                provider={PROVIDER_DEFAULT}
                loadingEnabled={true}
                onMapReady={handleMapReady}
                onPress={handleMapTap}
            >
                <Marker coordinate={coordinates} />
            </MapView>
        </View>
    );
};

const styles = StyleSheet.create({
    map: {
        width: '100%',
        height: 250,
        marginTop: 25,
        borderRadius: 10
    }
})