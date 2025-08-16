import React from 'react'
import { View } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { Button, Divider, List, Text as PaperText, Text, TextInput } from 'react-native-paper';
import { Image } from 'expo-image';
import { RegisterFormModel, initializeRegisterForm, mapCreateUser } from '../models/register-form.model'
import { CustomSnackbar } from '../../custom-snackbar';
import { authStyles } from '../styles/auth.style';
import { theme } from '../../../../configs/theme';
import { useRegisterMutation } from '../../../../api/auth.api';
import { CreateUserDto, GetSubregionDto } from '../../../../app/core/openapi';
import { validateRegisterForm, validateRegisterFormOnSubmit } from '../helpers/helper';
import { RegisterFormEnum } from '../enums/register-form.enum';
import { LoadingButton } from '../../loading-button';
import { useGetSubregionsQuery } from '../../../../api/general.api';

type Props = {
    setIsLogin: React.Dispatch<React.SetStateAction<boolean>>
};

export const SignupForm = ({ setIsLogin }: Props) => {

    const [searchSubregion, setSearchSubregion] = React.useState<string>('');
    const { data: subregions, refetch: refetchSubregions } = useGetSubregionsQuery(searchSubregion);
    const [register, { isLoading, error, reset }] = useRegisterMutation();
    const [registerForm, setRegisterForm] = React.useState<RegisterFormModel>(initializeRegisterForm());
    const [failedRegister, setFailedRegister] = React.useState<boolean>(false);
    const [passwordHidden, setPasswordHidden] = React.useState<boolean>(true);
    const [errorMessage, setErrorMessage] = React.useState<string>('Error! Failed to register your account. Please try again later.');
    const [showSubregionList, setShowSubregionList] = React.useState<boolean>(false);
    const [subregionList, setSubregionList] = React.useState<GetSubregionDto[]>([]);

    const onRegister = async (): Promise<void> => {
        const { user, invalid } = validateRegisterFormOnSubmit(registerForm);
        if (invalid) {
            setRegisterForm({ ...user });
            return;
        };
        const newUser: CreateUserDto = mapCreateUser(user);
        await register(newUser);
    };

    if (error) {
        reset();
        console.log(error)
        // @ts-ignore
        if (error?.data?.response?.code) setErrorMessage('Account already exists. Try logging in.');
        setFailedRegister(true);
    };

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
        setRegisterForm({
            ...registerForm,
            subregionId: {
                value: subregion.id,
                error: validateRegisterForm(subregion.id, RegisterFormEnum.SUB_REGION)
            }
        });
        setShowSubregionList(false);
    };

    return (
        <KeyboardAwareScrollView
            contentContainerStyle={{ 
                ...authStyles.scrollView, 
                justifyContent: 'center', 
                alignItems: 'center', 
                paddingVertical: 80,
                marginVertical: 15
            }}
            showsVerticalScrollIndicator={false}
            extraScrollHeight={30}
        >
            <Image
                contentFit='contain'
                source={require('../../../../../assets/logo_login.png')}
                transition={1000}
                style={{ ...authStyles.logo, height: '10%', marginBottom: 10 }}
            />
            <PaperText variant="headlineLarge">Register</PaperText>
            <View style={authStyles.inputContainer}>
                <TextInput
                    style={authStyles.input}
                    keyboardType="default"
                    mode="flat"
                    value={registerForm.firstName.value}
                    onChangeText={(value: string) => setRegisterForm({ ...registerForm, firstName: { value, error: validateRegisterForm(value, RegisterFormEnum.FIRSTNAME) } })}
                    label='First Name*'
                    placeholder="Enter first name"
                    error={registerForm.firstName.error !== null}
                />
                <Text style={authStyles.error}>{registerForm.firstName.error}</Text>
            </View>
            <View style={authStyles.inputContainer}>
                <TextInput
                    style={authStyles.input}
                    keyboardType="default"
                    mode="flat"
                    value={registerForm.lastName.value}
                    onChangeText={(value: string) => setRegisterForm({ ...registerForm, lastName: { value, error: validateRegisterForm(value, RegisterFormEnum.LASTNAME) } })}
                    label='Last Name*'
                    placeholder="Enter last name"
                    error={registerForm.lastName.error !== null}
                />
                <Text style={authStyles.error}>{registerForm.lastName.error}</Text>
            </View>
            <View style={authStyles.inputContainer}>
                <TextInput
                    style={authStyles.input}
                    keyboardType='phone-pad'
                    mode="flat"
                    value={registerForm.phoneNumber.value}
                    onChangeText={(value: string) => setRegisterForm({ ...registerForm, phoneNumber: { value, error: validateRegisterForm(value, RegisterFormEnum.PHONE_NUMBER) } })}
                    label='Phone Number*'
                    placeholder="Enter phone number"
                    error={registerForm.phoneNumber.error !== null}
                />
                <Text style={authStyles.error}>{registerForm.phoneNumber.error}</Text>
            </View>
            <View style={authStyles.inputContainer}>
                <TextInput
                    style={authStyles.input}
                    keyboardType='email-address'
                    mode="flat"
                    value={registerForm.emailAddress.value}
                    onChangeText={(value: string) => setRegisterForm({ ...registerForm, emailAddress: { value, error: validateRegisterForm(value, RegisterFormEnum.EMAIL_ADDRESS) } })}
                    label='Email Address*'
                    placeholder="Enter email address"
                    error={registerForm.emailAddress.error !== null}
                />
                <Text style={authStyles.error}>{registerForm.emailAddress.error}</Text>
            </View>
            <View style={authStyles.inputContainer}>
                <TextInput
                    label="Sub-Region *"
                    value={searchSubregion}
                    mode={'flat'}
                    style={authStyles.input}
                    placeholder='Enter sub-region name'
                    error={registerForm.subregionId.error !== null}
                    onChangeText={(value) => handleSubregionSearch(value)}
                    onBlur={() =>
                        setRegisterForm({
                            ...registerForm,
                            subregionId: {
                                value: registerForm.subregionId.value,
                                error: validateRegisterForm(registerForm.subregionId.value, RegisterFormEnum.SUB_REGION)
                            }
                        })
                    }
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
                <Text style={authStyles.error}>{registerForm.subregionId.error}</Text>
            </View>
            <View style={authStyles.inputContainer}>
                <TextInput
                    style={authStyles.input}
                    keyboardType="default"
                    mode="flat"
                    value={registerForm.password.value}
                    onChangeText={(value: string) => setRegisterForm({ ...registerForm, password: { value, error: validateRegisterForm(value, RegisterFormEnum.PASSWORD) } })}
                    label='Password*'
                    placeholder="Enter password"
                    secureTextEntry={passwordHidden}
                    right={
                        <TextInput.Icon
                            icon={passwordHidden ? "eye-off" : "eye"}
                            onPress={() => setPasswordHidden(!passwordHidden)}
                            color={theme.colors.primary}
                        />
                    }
                    error={registerForm.password.error !== null}
                />
                <Text style={authStyles.error}>{registerForm.password.error}</Text>
            </View>
            <View style={authStyles.optionsContainer}>
                <Button
                    mode='text'
                    onPress={() => setIsLogin(true)}
                >
                    Already have an Account?
                </Button>
            </View>
            <LoadingButton label={'Sign Up'} callback={onRegister} loading={isLoading} />
            <CustomSnackbar
                buttonLabel='Ok'
                visible={failedRegister}
                setVisible={setFailedRegister}
                message={errorMessage}
            />
        </KeyboardAwareScrollView>
    );
};
