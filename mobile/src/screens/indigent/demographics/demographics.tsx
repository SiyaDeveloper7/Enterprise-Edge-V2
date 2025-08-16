import { TouchableOpacity, View, StyleSheet,Text, Alert } from 'react-native';
import { TextInput, Checkbox, Button } from 'react-native-paper';
import { errorTextStyle, inputContainerStyle, inputStyle, titleStyle } from '../../../shared/styles/styles';
import React, { useEffect, useState } from 'react';
import { initializeBiographicsForm } from '../helpers/helper';
import { CreateIndigentDto, GetUserDto, MaritalStatusEnum } from '../../../app/core/openapi';
import { FormValidation } from '../helpers/form.validation';
import BaseScreen from '../../../shared/components/base-screen.component';
import { CreateIndigentFormEnum } from '../../e-services/application/forms/user-biographics/enums/create-indigent-form.enum';
import { SelectList } from 'react-native-dropdown-select-list';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '../../../redux/store';
import { setDemographics } from '../../../redux/features/indigent.slice';
export const IndigentDemographics = () => {
    const dispatch = useAppDispatch();
    const navigation = useNavigation();
    const [biographicsForm, setBiographicsForm] = React.useState<CreateIndigentDto>(initializeBiographicsForm());
    const [error, setError] = useState<{ field: string | null, errorValue: string | null }>();
    const [user, setUser] = React.useState<GetUserDto>();

    const handleSet = (field: CreateIndigentFormEnum, value: string | boolean): void => {
        setBiographicsForm({ ...biographicsForm, [field]: value });

        if (typeof value != 'boolean') setError({ field: field, errorValue: FormValidation(field, value) });
    }

    useEffect(() => {
        if (user) {
            promptIsForSelf(user);
        }
    }, [user]);
    
    const promptIsForSelf = (user: GetUserDto) => {
        Alert.alert(
            'Confirm',
            'Is this indigent application for yourself?',
            [
                {
                    text: 'No',
                    onPress: () => {
                    },
                    style: 'cancel',
                },
                {
                    text: 'Yes',
                    onPress: () => {
                        setBiographicsForm(prevForm => ({
                            ...prevForm,
                            [CreateIndigentFormEnum.FIRSTNAME]: user.firstName,
                            [CreateIndigentFormEnum.LASTNAME]: user.lastName,
                            [CreateIndigentFormEnum.CONTACT_NUMBER]: user.phoneNumber,
                            [CreateIndigentFormEnum.SUB_REGION_ID]: user.subregionId,
                        }));
                    },
                },
            ],
            { cancelable: false }
        );
    };

    return (

        <BaseScreen shouldBeLoggedIn={true} setUser={setUser}>
            <View style={{ marginBottom: 10, height:'80%' }}>

                {/* Heading */}
                <Text style={{ ...titleStyle }}>Biographic Information</Text>
                {/* Firstname */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'First Name *'}
                        placeholder={'Enter first name'}
                        value={biographicsForm.firstName}
                        error={error?.field == initializeBiographicsForm().firstName ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.FIRSTNAME, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.FIRSTNAME, biographicsForm.firstName) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.FIRSTNAME && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>

                {/* Lastname */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'Last Name *'}
                        placeholder={'Enter last name'}
                        value={biographicsForm.lastName}
                        error={error?.field == initializeBiographicsForm().lastName ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.LASTNAME, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.LASTNAME, biographicsForm.lastName) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.LASTNAME && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>
                {/* IdNumber */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'Id Number *'}
                        placeholder={'Enter id number'}
                        value={biographicsForm.idNumber}
                        error={error?.field == initializeBiographicsForm().idNumber ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.ID_NUMBER, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.ID_NUMBER, biographicsForm.idNumber) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.ID_NUMBER && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>
                {/* contact number */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'Contact Number *'}
                        placeholder={'Enter contact number'}
                        value={biographicsForm.contactNumber}
                        error={error?.field == initializeBiographicsForm().contactNumber ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.CONTACT_NUMBER, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.CONTACT_NUMBER, biographicsForm.contactNumber) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.CONTACT_NUMBER && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>
                <View style={{ ...inputContainerStyle }}>
                    {/* marital status */}
                    <SelectList
                        dropdownStyles={{ paddingTop: 10 }}
                        placeholder={"Marital Status"}
                        boxStyles={{

                            height: 50,
                            backgroundColor: '#ffffff',
                            borderRadius: 5,
                            width: '100%',
                            marginRight: 10
                        }}
                        setSelected={(val: MaritalStatusEnum): void => {
                            handleSet(CreateIndigentFormEnum.MARITAL_STATUS, val);
                        }}
                        data={Object.values(MaritalStatusEnum)}
                        save="value"
                    />
                     {error?.field === CreateIndigentFormEnum.MARITAL_STATUS && error.errorValue && (
                        <Text style={{ ...errorTextStyle }}>{error.errorValue}</Text>
                    )}
                </View>
                {/* houseHoldHeadDisabled*/}
                <View style={{ ...inputContainerStyle }}>

                    <TouchableOpacity
                        style={styles.container}
                        onPress={() => {
                            handleSet(CreateIndigentFormEnum.HOUSE_HOLD_PENSIONER, !biographicsForm.houseHoldHeadPensioner);
                        }}
                    >
                        <Text style={styles.text}>{'Is the house hold head a pensioner ?'}</Text>
                        <Checkbox
                            status={biographicsForm.houseHoldHeadPensioner ? 'checked' : 'unchecked'}
                            onPress={() => {
                                handleSet(CreateIndigentFormEnum.HOUSE_HOLD_PENSIONER, !biographicsForm.houseHoldHeadPensioner);
                            }}
                        />
                    </TouchableOpacity>
                </View>

                {/* houseHoldHeadDisabled*/}
                <View style={{ ...inputContainerStyle }}>

                    <TouchableOpacity
                        style={styles.container}
                        onPress={() => {
                            handleSet(CreateIndigentFormEnum.HOUSE_HOLD_HEAD_DISABLED, !biographicsForm.houseHoldHeadDisabled);
                        }}
                    >
                        <Text style={styles.text}>{'Is the house hold head disabled ?'}</Text>
                        <Checkbox
                            status={biographicsForm.houseHoldHeadDisabled ? 'checked' : 'unchecked'}
                            onPress={() => {
                                handleSet(CreateIndigentFormEnum.HOUSE_HOLD_HEAD_DISABLED, !biographicsForm.houseHoldHeadDisabled);
                            }}
                        />
                    </TouchableOpacity>
                </View>
                
            </View>
            <View style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                    paddingBottom: 10
                }}>
                    <Button style={styles.nextButton} disabled={!!(error?.errorValue&&error?.field)} onPress={() => {
                        dispatch(setDemographics(biographicsForm));
                        if(biographicsForm.maritalStatus ==MaritalStatusEnum.Single) navigation.navigate("Indigent",{screen:'HouseholdOccupants'}) 
                        else navigation.navigate("Indigent",{screen:'SpouseInfo'}) 
                    }} >
                        Next
                    </Button>
                </View>
        </BaseScreen>

    )


}
const styles = StyleSheet.create({
    container: {
        // flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 5,
        elevation: 1,
        shadowOpacity: 0.15,
        shadowRadius: 2,
        shadowOffset: { width: 0, height: 0 },
        marginBottom: 10,
        borderColor: '#000', 
        borderWidth: 1,
      },
      text: {
        fontSize: 16,
        color: '#000',
      },
    nextButton: {
        paddingTop: 10,
        paddingBottom: 10,
        fontSize: 20
    },
});
