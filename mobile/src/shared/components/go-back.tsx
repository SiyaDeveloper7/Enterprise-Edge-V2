import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const GoBack = () => {
    const navigation = useNavigation();
    return (
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
            <MaterialCommunityIcons
                size={30}
                name='chevron-left'
                style={{ color: 'white' }}
                type='Feather'
            />
        </TouchableOpacity>
    );
}
export default GoBack;