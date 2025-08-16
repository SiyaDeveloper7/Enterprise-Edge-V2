import React from 'react';
import { View } from 'react-native';
import { Button, Text as PaperText, TextInput } from 'react-native-paper';
import { Image } from 'expo-image';
import { CustomSnackbar } from '../../custom-snackbar';
import { useLoginMutation } from '../../../../api/auth.api';
import { AuthCredentialsDto } from '../../../../app/core/openapi';
import { theme } from '../../../../configs/theme';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { authStyles } from '../styles/auth.style';
import { LoadingButton } from '../../loading-button';

type Props = {
    setIsLogin: React.Dispatch<React.SetStateAction<boolean>>
};

export const LoginForm = ({ setIsLogin }: Props) => {

    const [login, { isLoading, isError, reset }] = useLoginMutation();
    const [emailAddress, setEmailAddress] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
    const [passwordHidden, setPasswordHidden] = React.useState<boolean>(true);
    const [unauthorized, setUnauthorized] = React.useState(false);

    const onLogin = async (): Promise<void> => {
        const data: AuthCredentialsDto = {
            emailAddress,
            password,
        };
        await login(data);
    };

    if (isError) {
        reset();
        setUnauthorized(true);
    };

    return (
        <KeyboardAwareScrollView
            contentContainerStyle={authStyles.scrollView}
            showsVerticalScrollIndicator={false}
            extraScrollHeight={30}
        >
            <Image
                contentFit='contain'
                source={require('../../../../../assets/logo_login.png')}
                transition={1000}
                style={{ ...authStyles.logo, left: 40 }}
            />
            <View style={authStyles.container}>
                <PaperText variant="headlineLarge">Login</PaperText>
                <View style={authStyles.inputContainer}>
                    <TextInput
                        style={authStyles.input}
                        keyboardType="email-address"
                        mode="flat"
                        value={emailAddress}
                        onChangeText={(value: string) => setEmailAddress(value)}
                        label="Email Address"
                        placeholder="Enter email address"
                        left={<TextInput.Icon icon="email" color={theme.colors.primary} />}
                    />
                </View>
                <View style={authStyles.inputContainer}>
                    <TextInput
                        style={authStyles.input}
                        keyboardType="default"
                        mode="flat"
                        value={password}
                        onChangeText={(value: string) => setPassword(value)}
                        label="Password"
                        placeholder="Enter password"
                        returnKeyType='done'
                        secureTextEntry={passwordHidden}
                        onSubmitEditing={() => onLogin()}
                        left={<TextInput.Icon icon="lock" color={theme.colors.primary} />}
                        right={
                            <TextInput.Icon
                                icon={passwordHidden ? "eye-off" : "eye"}
                                onPress={() => setPasswordHidden(!passwordHidden)}
                                color={theme.colors.primary}
                            />
                        }
                    />
                </View>
                <View style={{...authStyles.optionsContainer, marginVertical: 10}}>
                    <Button
                        mode='text'
                        onPress={() => setIsLogin(false)}
                    >
                        Don't have an Account?
                    </Button>
                    <Button
                        mode='text'
                    >
                        Forgot Password?
                    </Button>
                </View>
                <LoadingButton label={'Login'} callback={onLogin} loading={isLoading} />
                <CustomSnackbar
                    buttonLabel='Ok'
                    visible={unauthorized}
                    setVisible={setUnauthorized}
                    message={'Unauthorized. Please make sure you entered the correct details'}
                />
            </View>
        </KeyboardAwareScrollView>
    );
};