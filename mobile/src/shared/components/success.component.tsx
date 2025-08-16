import * as React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SuccessParamList } from '../../types/types';
import Lottie from 'lottie-react-native';
import { useNavigation } from '@react-navigation/native';
import { LoadingButton } from './loading-button';
import { Surface } from 'react-native-paper';
import { theme } from '../../configs/theme';

type Props = NativeStackScreenProps<SuccessParamList, 'Done'>;

const SuccessComponent = ({ route }: Props) => {
    const navigation = useNavigation();
    const { message } = route.params;

    navigation.addListener('beforeRemove', (event) => {
        event.preventDefault();
    });

    const onOkayPressed = (): void => {
        navigation.navigate('Home');
    };

    return (
        <Surface style={styles.container} elevation={0}>
            <View style={styles.contentContainer}>
                <View style={styles.animationContainer}>
                    <Lottie
                        autoPlay
                        loop={false}
                        style={styles.animation}
                        source={require('../animations/tick.json')} 
                    />
                </View>
                <Text style={styles.text}>{message}</Text>
                <LoadingButton 
                    label={'OK'} 
                    style={styles.button} 
                    callback={onOkayPressed} 
                />
            </View>
        </Surface>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    contentContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    animationContainer: {
        width: '100%',
        height: 280,
        marginBottom: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    animation: {
        width: '100%',
        height: '100%',
        aspectRatio: 1,
    },
    text: {
        fontWeight: '600',
        fontSize: 24,
        // color: theme.colors.text,
        textAlign: 'center',
        marginBottom: 48,
        letterSpacing: 0.2,
    },
    button: {
        width: '100%',
        maxWidth: 280,
        height: 48,
        borderRadius: 8,
    }
}); 
export default SuccessComponent;