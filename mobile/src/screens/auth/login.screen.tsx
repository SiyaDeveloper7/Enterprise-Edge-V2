import * as React from "react";
import {
    Dimensions,
    ImageBackground,
    ScrollView,
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
} from "react-native";
import { Button, TextInput } from 'react-native-paper';
import { lightTheme } from '../../configs/theme';
import { useLoginMutation } from '../../api/auth.api';
import { AuthCredentialsDto } from "../../app/core/openapi";
import { CustomSnackbar } from "../../shared/components/custom-snackbar";
import { useAppDispatch } from "../../redux/store";
import { signOut } from "../../redux/features/auth.slice";

export const LoginScreen = (): React.JSX.Element => {
    const [login, { isLoading }] = useLoginMutation();
    const [emailAddress, setEmailAddress] = React.useState<string>('');
    const [password, setPassword] = React.useState<string>('');
    const [passwordHidden, setPasswordHidden] = React.useState<boolean>(true);
    const [unauthorized, setUnauthorized] = React.useState<boolean>(false);
    const dispatch = useAppDispatch();

    const onLogin = async (): Promise<void> => {
        dispatch(signOut())
        try {
            await login({ emailAddress, password } as AuthCredentialsDto)
            
        } catch (error) {
            console.log(error)
        }
    };
    return (
        <>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <ImageBackground
                    style={styles.image}
                >
                    <Text style={{ color: '#ffffff', alignSelf: 'center', alignContent: 'center', position: 'absolute', top: 100, fontSize: 50, fontWeight: 'bold' }}>Logo Here</Text>
                </ImageBackground>

                <View style={styles.bottomView}>
                    <View style={{ padding: 40 }}>
                        <Text style={styles.welcomeText}>Welcome,</Text>
                        <View style={styles.formInputs}>
                            <TextInput
                                label="Email Address"
                                value={emailAddress}
                                mode="outlined"
                                onChangeText={(text: string) => setEmailAddress(text.trim())}
                                keyboardType={"email-address"}
                                style={{
                                    backgroundColor: "#ffffff",
                                    borderColor: lightTheme.colors.secondary,
                                }}
                                left={<TextInput.Icon icon="email" />}
                            />

                            <TextInput
                                label="Password"
                                value={password}
                                secureTextEntry={passwordHidden}
                                mode="outlined"
                                onChangeText={(text: string) => setPassword(text.trim())}
                                keyboardType={"default"}
                                style={{
                                    backgroundColor: "#ffffff",
                                    borderColor: lightTheme.colors.secondary,
                                    marginTop: 20,
                                }}
                                left={<TextInput.Icon icon="lock" />}
                                right={
                                    <TextInput.Icon
                                        icon={passwordHidden ? "eye-off" : "eye"}
                                        onPress={() => setPasswordHidden(!passwordHidden)}
                                    />
                                }
                                autoCapitalize="none"
                            />
                        </View>
                        <View style={[styles.fullWidth, styles.viewForgot]}>
                            <TouchableOpacity>
                                <Text
                                    style={{ color: lightTheme.colors.primary, fontSize: 15 }}
                                >
                                    Forgot password?
                                </Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.loginButtonView}>
                            <Button
                                buttonColor={"primary"}
                                mode={"outlined"}
                                style={styles.loginButton}
                                loading={isLoading}
                                onPress={onLogin}
                            >
                                <Text style={styles.loginText}>Login</Text>
                            </Button>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <CustomSnackbar
                visible={unauthorized}
                setVisible={setUnauthorized}
                message='Unauthorized. Please make sure you  the correct details'
                buttonLabel='Ok'
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    image: {
        height: Dimensions.get("window").height / 2.5,
        backgroundColor: lightTheme.colors.primary,
    },
    bottomView: {
        flex: 1.5,
        backgroundColor: "#ffffff",
        bottom: 20,
        borderTopStartRadius: 60,
        borderTopEndRadius: 60,
    },
    welcomeText: {
        fontSize: 25,
        fontWeight: "bold",
    },
    formInputs: {
        marginTop: 50,
    },
    loginButtonView: {
        height: 100,
        justifyContent: "center",
        alignItems: "center",
    },
    loginButton: {
        alignSelf: "center",
        backgroundColor: lightTheme.colors.primary,
        width: Dimensions.get("window").width / 2,
        justifyContent: "center",
        borderColor: lightTheme.colors.primary,
    },
    loginText: {
        color: "#ffffff",
        fontWeight: "bold",
    },
    bottomTextContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0, // Optional: Adjust horizontal position
        right: 0, // Optional: Adjust horizontal position
        padding: 15, // Optional: Add padding
    },
    bottomText: {
        fontSize: 18,
        textAlign: 'center', // Optional: Center the text
    },
    fullWidth: {
        width: '100%',
    },
    viewForgot: {
        alignItems: 'flex-end',
        marginBottom: 5,
        marginTop: 5,
    },
});