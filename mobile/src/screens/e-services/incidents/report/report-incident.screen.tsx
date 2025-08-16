import React from 'react';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { LatLng } from 'react-native-maps';
import { useReportIncidentMutation, useUploadIncidentPhotosMutation } from '../../../../api/incident.api';
import { GetUserDto, CreateIncidentDto } from '../../../../app/core/openapi';
import { theme } from '../../../../configs/theme';
import { ImageDto } from '../../../../models/image.dto';
import BaseScreen from '../../../../shared/components/base-screen.component';
import { CustomCamera } from '../../../../shared/components/custom-camera';
import { LoadingButton } from '../../../../shared/components/loading-button';
import { FileUploadTypeEnum } from '../../../../shared/enums/file-upload-type.enum';
import { titleStyle, customCard, shadowStyle } from '../../../../shared/styles/styles';
import { IncidentReportForm } from './components/incident-report-form';
import { validateIncidentReportFormOnSubmit } from './helpers/helper';
import { IncidentReportFormDto, initalizeIncidentReportForm, mapIncidentObject } from './models/incident-report-form.dto';

export const ReportIncidentScreen = (): React.JSX.Element => {
    const [reportIncident, { data: reportIncidentData, error: reportIncidentError, isLoading: reportIncidentLoading, isSuccess: reportIncidentSuccess, reset: reportIncidentReset }] = useReportIncidentMutation();
    const [uploadPhotos, { error: uploadError, isLoading: uploadLoading, isSuccess: uploadSuccess, reset: uploadReset }] = useUploadIncidentPhotosMutation();
    const navigation = useNavigation();
    const [images, setImages] = React.useState<ImageDto[]>([]);
    const [takeImage, setTakeImage] = React.useState<boolean>(false);
    const [searchSubregion, setSearchSubregion] = React.useState<string>('');
    const [reference, setReference] = React.useState<string>('');
    const [incidentForm, setIncidentForm] = React.useState<IncidentReportFormDto>(initalizeIncidentReportForm());
    const [user, setUser] = React.useState<GetUserDto>();
    const [coordinates, setCoordinates] = React.useState<LatLng>({
        latitude: 0,
        longitude: 0
    });

    const addImage = (image: ImageDto): void => {
        setImages([...images, image]);
        setTakeImage(false);
    };

    const removeImage = (image: ImageDto): void => {
        setImages([...images.filter((img: ImageDto) => img.uri !== image.uri)]);
    };

    const handleSubmit = async (): Promise<void> => {
        const { incidentReportForm, invalid } = validateIncidentReportFormOnSubmit(incidentForm);
        if (invalid) {
            setIncidentForm({ ...incidentReportForm });
            return;
        };
        const newIncident: CreateIncidentDto = mapIncidentObject(incidentReportForm, coordinates, user?.id as string);
        if (!newIncident.subregionId) newIncident.subregionId = user?.subregionId as string
        // console.log(newIncident)
        await reportIncident(newIncident);
    };

    const handleImageUpload = async (): Promise<void> => {
        reportIncidentReset();
    
        const uploadPayload = {
            incidentId: reportIncidentData?.id as string,
            fileType: FileUploadTypeEnum.INCIDENT,
            files: images.map((image: ImageDto) => ({
                name: image.name,
                base64: image.base64,
            }))
        };
    
        await uploadPhotos(uploadPayload);
    };

    if (takeImage) return <CustomCamera addImage={addImage} />

    if (reportIncidentSuccess) {
        reportIncidentReset();
        if (images.length > 0) {
            setReference(reportIncidentData?.reference as string)
            console.log(handleImageUpload);
            handleImageUpload();
        }
        else navigation.navigate('Success', { screen: 'Done', params: { message: `Incident report submitted successfully. Reference: ${reportIncidentData?.reference}` } });
    };

    if (reportIncidentError) {
        reportIncidentReset();
        console.log(reportIncidentError, 'report error');
    };

    if (uploadSuccess) {
        uploadReset();
        navigation.navigate('Success', { screen: 'Done', params: { message: `Incident report submitted successfully. Reference: ${reference}` } });
    };

    if (uploadError) uploadReset();

    return (
        <BaseScreen shouldBeLoggedIn={true} setUser={setUser}>
            <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
                <IncidentReportForm
                    incidentForm={incidentForm}
                    setIncidentForm={setIncidentForm}
                    searchSubregion={searchSubregion}
                    setSearchSubregion={setSearchSubregion}
                    coordinates={coordinates}
                    setCoordinates={setCoordinates}
                />
                <Text style={{ ...titleStyle, marginTop: 10, marginBottom: 20 }}>Images</Text>
                <View style={styles.container}>
                    {
                        images.map((image: ImageDto, i: number) => (
                            <View key={i} style={styles.imageCard}>
                                <Image
                                    source={{ uri: image.uri }}
                                    style={styles.image}
                                    contentFit='cover'
                                />
                                <TouchableOpacity
                                    style={styles.delete}
                                    onPress={() => removeImage(image)}
                                >
                                    <MaterialIcons name="delete" size={24} color="red" />
                                </TouchableOpacity>
                            </View>
                        ))
                    }
                    <TouchableOpacity
                        style={styles.imageCard}
                        onPress={() => setTakeImage(true)}
                    >
                        <MaterialCommunityIcons name="camera-plus-outline" size={50} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>
            </KeyboardAwareScrollView>
            <LoadingButton label={'Submit'} callback={handleSubmit} loading={uploadLoading || reportIncidentLoading} />
        </BaseScreen>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        marginVertical: 5,
    },
    input: {
        height: 40,
    },
    container: {
        width: '100%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: 15,
        columnGap: 14,
        padding: 5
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
    delete: {
        position: 'absolute',
        top: 5,
        right: 5,
        padding: 5,
        borderRadius: 100,
        backgroundColor: '#fff',
        ...shadowStyle,
        elevation: 4,
        shadowOpacity: 0.8,
        shadowColor: 'red'
    }
});