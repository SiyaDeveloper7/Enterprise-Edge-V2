import React, { Dispatch } from 'react'
import { Entypo, Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { NavigationProp } from '@react-navigation/native';
import { AnyAction } from '@reduxjs/toolkit';
import { signOut } from '../../../redux/features/auth.slice';
import { theme } from '../../../configs/theme';

type Props = {
    icon: any;
    text: string;
    route?: string;
    isDisabled: boolean;
    navigation: NavigationProp<ReactNavigation.RootParamList>;
    dispatch: Dispatch<AnyAction>
};

export const MenuItem = ({ icon, text, route, isDisabled, navigation, dispatch }: Props): React.JSX.Element => {
    
    const handlePress = (): void => {
        if(text === 'Log out') {
            dispatch(signOut());
            return;
        };
        navigation.navigate(route as any);
    };

    const resolveColor = ():string => isDisabled ? '#666' : theme.colors.primary;

    return (
        <TouchableOpacity
            style={{...styles.container, borderBottomColor: resolveColor()}}
            onPress={handlePress}
            disabled={isDisabled}
        >
            <View style={styles.innerContainer}>
                <Ionicons name={icon} style={{fontSize: 20, color: resolveColor()}} />
                <Text variant="bodyLarge">{text}</Text>
            </View>
            < Entypo name="triangle-right" style={{fontSize: 26, color: resolveColor()}} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        paddingBottom: 8,
        paddingHorizontal: 2,
        marginVertical: 8
    },
    innerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
});