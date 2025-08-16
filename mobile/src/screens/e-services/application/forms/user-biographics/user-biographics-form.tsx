import React from 'react'
import { Text, View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { errorTextStyle, inputContainerStyle, inputStyle, titleStyle } from '../../../../../shared/styles/styles';
import { UserBiographicsFormValidation } from './helpers/user-biographics-form.validation';
import { UserBiographicsFormEnum } from './enums/user-biographics-form.enum';
import { UserBiographicsFormDto } from '../../../../../models/forms/user-biographics-form.dto';

type Props = {
    userBiographicsForm: UserBiographicsFormDto,
    setUserBiographicsForm: React.Dispatch<React.SetStateAction<UserBiographicsFormDto>>
};

export const UserBiographicsForm = ({ userBiographicsForm, setUserBiographicsForm }: Props) => {
    return (
        <View style={{ marginBottom: 10 }}>
            
            {/* Heading */}
            <Text style={{ ...titleStyle }}>Biographic Information</Text>

            {/* Firstname */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'First Name *'}
                    placeholder={'Enter first name'}
                    value={userBiographicsForm.firstName.value}
                    error={userBiographicsForm.firstName.error ? true : false}
                    onChangeText={(value) => setUserBiographicsForm({ ...userBiographicsForm, firstName: { value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.FIRSTNAME, value) } })}
                    onBlur={() => setUserBiographicsForm({ ...userBiographicsForm, firstName: { value: userBiographicsForm.firstName.value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.FIRSTNAME, userBiographicsForm.firstName.value) } })}
                    style={{...inputStyle}}
                />
                {
                    userBiographicsForm.firstName.error
                        ? <Text style={{...errorTextStyle}}>{userBiographicsForm.firstName.error}</Text>
                        : null
                }
            </View>

            {/* Lastname */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'Last Name *'}
                    placeholder={'Enter last name'}
                    value={userBiographicsForm.lastName.value}
                    error={userBiographicsForm.lastName.error ? true : false}
                    onChangeText={(value) => setUserBiographicsForm({ ...userBiographicsForm, lastName: { value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.LASTNAME, value) } })}
                    onBlur={() => setUserBiographicsForm({ ...userBiographicsForm, lastName: { value: userBiographicsForm.lastName.value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.LASTNAME, userBiographicsForm.lastName.value) } })}
                    style={{...inputStyle}}
                />
                {
                    userBiographicsForm.lastName.error
                        ? <Text style={{...errorTextStyle}}>{userBiographicsForm.lastName.error}</Text>
                        : null
                }
            </View>

            {/* ID Number */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    keyboardType='phone-pad'
                    label={'ID Number *'}
                    placeholder={'Enter ID Number'}
                    value={userBiographicsForm.idNumber.value}
                    error={userBiographicsForm.idNumber.error ? true : false}
                    onChangeText={(value) => setUserBiographicsForm({ ...userBiographicsForm, idNumber: { value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.ID_NUMBER, value) } })}
                    onBlur={() => setUserBiographicsForm({ ...userBiographicsForm, idNumber: { value: userBiographicsForm.idNumber.value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.ID_NUMBER, userBiographicsForm.idNumber.value, true) } })}
                    style={{...inputStyle}}
                />
                {
                    userBiographicsForm.idNumber.error
                        ? <Text style={{...errorTextStyle}}>{userBiographicsForm.idNumber.error}</Text>
                        : null
                }
            </View>

            {/* Contact Number */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    keyboardType='phone-pad'
                    label={'Contact Number *'}
                    placeholder={'Enter contact number'}
                    value={userBiographicsForm.contactNumber.value}
                    error={userBiographicsForm.contactNumber.error ? true : false}
                    onChangeText={(value) => setUserBiographicsForm({ ...userBiographicsForm, contactNumber: { value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.CONTACT_NUMBER, value) } })}
                    onBlur={() => setUserBiographicsForm({ ...userBiographicsForm, contactNumber: { value: userBiographicsForm.contactNumber.value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.CONTACT_NUMBER, userBiographicsForm.contactNumber.value, true) } })}
                    style={{...inputStyle}}
                />
                {
                    userBiographicsForm.contactNumber.error
                        ? <Text style={{...errorTextStyle}}>{userBiographicsForm.contactNumber.error}</Text>
                        : null
                }
            </View>

            {/* Email Address */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    keyboardType='email-address'
                    label={'Email Address *'}
                    placeholder={'Enter email address'}
                    value={userBiographicsForm.emailAddress.value}
                    error={userBiographicsForm.emailAddress.error ? true : false}
                    onChangeText={(value) => setUserBiographicsForm({ ...userBiographicsForm, emailAddress: { value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.EMAIL_ADDRESS, value) } })}
                    onBlur={() => setUserBiographicsForm({ ...userBiographicsForm, emailAddress: { value: userBiographicsForm.emailAddress.value, error: UserBiographicsFormValidation(UserBiographicsFormEnum.EMAIL_ADDRESS, userBiographicsForm.emailAddress.value, true) } })}
                    style={{...inputStyle}}
                />
                {
                    userBiographicsForm.emailAddress.error
                        ? <Text style={{...errorTextStyle}}>{userBiographicsForm.emailAddress.error}</Text>
                        : null
                }
            </View>
        </View>
    );
};