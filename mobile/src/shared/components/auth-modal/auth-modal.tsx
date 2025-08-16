import React from 'react';
import { Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { LoginForm } from './components/login.form';
import { Portal } from 'react-native-paper';
import { SignupForm } from './components/signup.form';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../../configs/theme';
import { shadowStyle } from '../../styles/styles';
import { useNavigation } from '@react-navigation/native';

type Props = {
    isLoggedIn: boolean;
};

export const AuthModal = ({ isLoggedIn }: Props) => {

    const [isLogin, setIsLogin] = React.useState<boolean>(true);
    const navigation = useNavigation();

    return (
        <Portal>
            <Modal visible={!isLoggedIn}>
                {
                    isLogin
                    ? <LoginForm setIsLogin={setIsLogin} />
                    : <SignupForm setIsLogin={setIsLogin} />
                }
                {/* <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="close" size={25} color={theme.colors.background} />
                </TouchableOpacity> */}
            </Modal>
        </Portal>
    );
};

const styles = StyleSheet.create({
    cancelButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        borderRadius: 100,
        backgroundColor: theme.colors.primary,
        padding: 5,
        ...shadowStyle
    }
});