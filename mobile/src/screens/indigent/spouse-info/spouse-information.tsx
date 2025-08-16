import { useState } from "react";
import { CreateIndigentFormEnum } from "../../e-services/application/forms/user-biographics/enums/create-indigent-form.enum";
import { CreateIndigentDto, MariageTypeEnum } from "../../../app/core/openapi";
import React from "react";
import { initializeBiographicsForm } from "../helpers/helper";
import { FormValidation } from "../helpers/form.validation";
import BaseScreen from "../../../shared/components/base-screen.component";
import { View,StyleSheet } from "react-native";
import { errorTextStyle, inputContainerStyle, inputStyle, titleStyle } from "../../../shared/styles/styles";
import { TextInput, Text, Button } from "react-native-paper";
import { SelectList } from "react-native-dropdown-select-list";
import { useNavigation } from "@react-navigation/native";
import { useAppDispatch, useAppSelector } from "../../../redux/store";
import { getDemographics, setSpouseInfo } from "../../../redux/features/indigent.slice";

export const SpouseInfo = () => {
    const dispatch = useAppDispatch();
    const demographics = useAppSelector((state) => getDemographics(state));
    const navigation = useNavigation();
    const [biographicsForm, setBiographicsForm] = React.useState<CreateIndigentDto>(initializeBiographicsForm());
    const [error, setError] = useState<{ field: string | null, errorValue: string | null }>();

    const handleSet = (field: CreateIndigentFormEnum, value: string | boolean): void => {
        setBiographicsForm({ ...biographicsForm, [field]: value });

        if (typeof value != 'boolean') setError({ field: field, errorValue: FormValidation(field, value) });
    }

    return (

        <BaseScreen>
            <View style={{ marginBottom: 10, height: '80%' }}>

                {/* Heading */}
                <Text style={{ ...titleStyle }}>Spouse Information</Text>
                {/* Firstname */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'First Name *'}
                        placeholder={'Enter spouse first name'}
                        value={biographicsForm.spouseFirstName}
                        error={error?.field == initializeBiographicsForm().spouseFirstName ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.SPOUSE_FIRST_NAME, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.SPOUSE_FIRST_NAME, biographicsForm.spouseFirstName) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.SPOUSE_FIRST_NAME && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>

                {/* Lastname */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'Last Name *'}
                        placeholder={'Enter spouse last name'}
                        value={biographicsForm.spouseLastName}
                        error={error?.field == initializeBiographicsForm().spouseLastName ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.SPOUSE_LAST_NAME, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.SPOUSE_LAST_NAME, biographicsForm.spouseLastName) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.SPOUSE_LAST_NAME && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>
                {/* IdNumber */}
                <View style={{ ...inputContainerStyle }}>
                    <TextInput
                        mode='outlined'
                        label={'Id Number *'}
                        placeholder={'Enter spouse id number'}
                        value={biographicsForm.spouseIdNumber}
                        error={error?.field == initializeBiographicsForm().spouseIdNumber ? true : false}
                        onChangeText={(value) => { handleSet(CreateIndigentFormEnum.SPOUSE_ID_NUMBER, value) }}
                        onBlur={() => { handleSet(CreateIndigentFormEnum.SPOUSE_ID_NUMBER, biographicsForm.spouseIdNumber) }}
                        style={{ ...inputStyle }}
                    />
                    {
                        error?.field == CreateIndigentFormEnum.SPOUSE_ID_NUMBER && error.errorValue
                            ? <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
                            : null
                    }
                </View>

                <View style={{ ...inputContainerStyle }}>
                    {/* marital status */}
                    <SelectList
                        dropdownStyles={{ paddingTop: 10 }}
                        placeholder={"Marriage Type"}
                        boxStyles={{

                            height: 50,
                            backgroundColor: '#ffffff',
                            borderRadius: 5,
                            width: '100%',
                            marginRight: 10
                        }}
                        setSelected={(val: MariageTypeEnum): void => {
                            handleSet(CreateIndigentFormEnum.MARITAL_STATUS, val);
                        }}
                        data={Object.values(MariageTypeEnum).filter(x=>x!='Not married')}
                        save="value"
                    />
                </View>

            </View>
            
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingBottom: 10
            }}>
                <Button style={styles.nextButton} onPress={()=>{navigation.navigate("Indigent",{screen:'Demographics'})}}>
                    Prev
                </Button>
                <Button style={styles.nextButton} disabled={!!(error?.errorValue&&error?.field)} onPress={()=>{
                    const input: CreateIndigentDto = demographics!;
                    input.spouseFirstName =biographicsForm.spouseFirstName;
                    input.spouseLastName = biographicsForm.spouseLastName;
                    input.spouseIdNumber = biographicsForm.spouseIdNumber
                    input.MariageType =biographicsForm.MariageType
                    dispatch(setSpouseInfo(input));
                    navigation.navigate("Indigent",{screen:'HouseholdOccupants'})}} >
                    Next
                </Button>
            </View>
        </BaseScreen>

    )


}

const styles = StyleSheet.create({

    nextButton: {
        paddingTop: 10,
        paddingBottom: 10,
        fontSize: 20
    },
});