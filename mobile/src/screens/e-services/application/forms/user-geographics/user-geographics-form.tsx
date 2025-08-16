import React from 'react'
import { Text, View } from 'react-native';
import { TextInput } from 'react-native-paper';
import { errorTextStyle, inputContainerStyle, inputStyle, titleStyle } from '../../../../../shared/styles/styles';
import { UserGeographicsFormDto } from '../../../../../models/forms/user-geographics-form.dto';
import { UserGeographicsFormValidation } from './helpers/usergeographics-form.validation';
import { UserGeographicsFormEnum } from './enums/user-geographics-form.enum';

type Props = {
    userGeographicsForm: UserGeographicsFormDto,
    setUserGeographicsForm: React.Dispatch<React.SetStateAction<UserGeographicsFormDto>>
};

export const UserGeographicsForm = ({ userGeographicsForm, setUserGeographicsForm }: Props) => {
    return (
        <View style={{ marginBottom: 10 }}>
            
            {/* Heading */}
            <Text style={{ ...titleStyle, marginTop: 10 }}>Geographic Information</Text>

            {/* Address Line 1 */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'Address Line 1 *'}
                    placeholder={'Enter address line 1'}
                    value={userGeographicsForm.addressLine1.value}
                    error={userGeographicsForm.addressLine1.error ? true : false}
                    onChangeText={(value) => setUserGeographicsForm({ ...userGeographicsForm, addressLine1: { value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.ADDRESS_LINE1, value) } })}
                    onBlur={() => setUserGeographicsForm({ ...userGeographicsForm, addressLine1: { value: userGeographicsForm.addressLine1.value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.ADDRESS_LINE1, userGeographicsForm.addressLine1.value) } })}
                    style={{...inputStyle}}
                />
                {
                    userGeographicsForm.addressLine1.error
                        ? <Text style={{...errorTextStyle}}>{userGeographicsForm.addressLine1.error}</Text>
                        : null
                }
            </View>

            {/* Address Line 2 */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'Address Line 2'}
                    value={userGeographicsForm.addressLine2.value}
                    onChangeText={(value) => setUserGeographicsForm({ ...userGeographicsForm, addressLine1: { value, error: null } })}
                    style={{...inputStyle}}
                />
            </View>

            {/* City */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'City *'}
                    placeholder={'Enter city'}
                    value={userGeographicsForm.city.value}
                    error={userGeographicsForm.city.error ? true : false}
                    onChangeText={(value) => setUserGeographicsForm({ ...userGeographicsForm, city: { value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.CITY, value) } })}
                    onBlur={() => setUserGeographicsForm({ ...userGeographicsForm, city: { value: userGeographicsForm.city.value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.CITY, userGeographicsForm.city.value) } })}
                    style={{...inputStyle}}
                />
                {
                    userGeographicsForm.city.error
                        ? <Text style={{...errorTextStyle}}>{userGeographicsForm.city.error}</Text>
                        : null
                }
            </View>

            {/* Province */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'Province *'}
                    placeholder={'Enter province'}
                    value={userGeographicsForm.province.value}
                    error={userGeographicsForm.province.error ? true : false}
                    onChangeText={(value) => setUserGeographicsForm({ ...userGeographicsForm, province: { value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.PROVINCE, value) } })}
                    onBlur={() => setUserGeographicsForm({ ...userGeographicsForm, province: { value: userGeographicsForm.province.value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.PROVINCE, userGeographicsForm.province.value) } })}
                    style={{...inputStyle}}
                />
                {
                    userGeographicsForm.province.error
                        ? <Text style={{...errorTextStyle}}>{userGeographicsForm.province.error}</Text>
                        : null
                }
            </View>

            {/* Postal Code */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    keyboardType='phone-pad'
                    label={'Postal Code *'}
                    placeholder={'Enter postal code'}
                    value={userGeographicsForm.postalCode.value}
                    error={userGeographicsForm.postalCode.error ? true : false}
                    onChangeText={(value) => setUserGeographicsForm({ ...userGeographicsForm, postalCode: { value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.POSTAL_CODE, value) } })}
                    onBlur={() => setUserGeographicsForm({ ...userGeographicsForm, postalCode: { value: userGeographicsForm.postalCode.value, error: UserGeographicsFormValidation(UserGeographicsFormEnum.POSTAL_CODE, userGeographicsForm.postalCode.value, true) } })}
                    style={{...inputStyle}}
                />
                {
                    userGeographicsForm.postalCode.error
                        ? <Text style={{...errorTextStyle}}>{userGeographicsForm.postalCode.error}</Text>
                        : null
                }
            </View>
        </View>
    );
};