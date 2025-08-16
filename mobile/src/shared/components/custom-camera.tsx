import { View, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { CameraView, useCameraPermissions, PermissionResponse, CameraCapturedPicture } from 'expo-camera/next';
import { Feather, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../configs/theme';
import { shadowStyle } from '../styles/styles';
import { ImageDto } from '../../models/image.dto';
import { Image } from 'expo-image';
import { CameraType, ImageType } from 'expo-camera';

type Props = {
    addImage(image: ImageDto): void
};

export const CustomCamera = ({ addImage }: Props): React.JSX.Element => {

    const [permission, requestPermission] = useCameraPermissions();
    const [cameraRef, setCameraRef] = React.useState<CameraView>();
    const getPermission = async (): Promise<PermissionResponse> => await requestPermission();
    const [image, setImage] = React.useState<ImageDto>();

    const capture = async () => {
        if (!cameraRef) {
            console.log('no cam')
            return;
        };
        const photo: CameraCapturedPicture = await cameraRef.takePictureAsync({
            quality: 0.5,
            base64: true,
            imageType: ImageType.png,
        }) as CameraCapturedPicture;
        const img: ImageDto = {
            name: 'IMG-' + new Date().toISOString(),
            uri: photo.uri,
            base64: photo.base64 as string
        };
        setImage(img);
    };

    React.useEffect(() => {
        if (!permission?.granted) getPermission();
    }, [permission]);

    if (image) {
        return (
            <>
                <Image source={{ uri: image.uri }} style={styles.camera} />
                <View style={{...styles.buttonContainer, justifyContent: 'space-between'}}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => setImage(undefined)}
                    >
                        <MaterialCommunityIcons name="camera-retake" style={styles.buttonIcon} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => addImage(image)}
                    >
                        <Feather name="save" style={styles.buttonIcon} />
                    </TouchableOpacity>
                </View>
            </>
        )
    }

    return (
        <CameraView
            style={styles.camera}
            type={CameraType.back}
            mode='picture'
            ref={(ref: CameraView) => setCameraRef(ref)}
        >
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={capture}
                >
                    <FontAwesome5 name="camera-retro" style={styles.buttonIcon} />
                </TouchableOpacity>
            </View>
        </CameraView>
    )
};

const styles = StyleSheet.create({
    camera: {
        width: '100%',
        height: '100%'
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 50,
        paddingHorizontal: 30,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center'
    },
    button: {
        ...shadowStyle,
        padding: 20,
        borderRadius: 100,
        backgroundColor: theme.colors.primary
    },
    buttonIcon: {
        fontSize: 35,
        color: '#fff'
    }
})