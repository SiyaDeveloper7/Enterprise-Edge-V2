import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { Card, TextInput, Text, IconButton } from "react-native-paper";
import { CreateHouseHoldOccupantDto } from "../../../app/core/openapi";
import { CreateHouseHoldOccupantsFormEnum } from "../../e-services/application/forms/user-biographics/enums/create-house-hold-occupants.enum";
import { initializeHouseHoldOccupantsForm } from "../helpers/helper";
import { FormValidation } from "../helpers/form.validation";
import {
  errorTextStyle,
  inputContainerStyle,
  inputStyle,
  titleStyle,
} from "../../../shared/styles/styles";
import { theme } from "../../../configs/theme";

const RightContent = (props: any) => (
  <IconButton {...props} style={{
      marginRight: 20
  }} size={20} />
)


type Props = {
  onRemove() :void
  returnItem(item: CreateHouseHoldOccupantDto): void
};

const HouseHoldOccupantsCard = ({onRemove,  returnItem}:Props): React.JSX.Element => {

  const [houseHoldForm, setHouseHoldForm] = React.useState<CreateHouseHoldOccupantDto>(initializeHouseHoldOccupantsForm());
  const [error, setError] = useState<{ field: string | null; errorValue: string | null }>();

  const handleSet = (field: CreateHouseHoldOccupantsFormEnum, value: string | boolean): void => {
    setHouseHoldForm({ ...houseHoldForm, [field]: value });

    if (typeof value !== 'boolean') setError({ field: field, errorValue: FormValidation(field, value) });
  };

useEffect(()=>{
  returnItem(houseHoldForm);
},[houseHoldForm])

  return (
    <Card style={{ marginVertical: 10, paddingBottom:15, backgroundColor:'white' }}>
      <Card.Title
        right={() => (
          <RightContent
            iconColor={theme.colors.primary}
            size={20}   
            onPress={onRemove}
            icon={'minus'} />    
        )}
        title={''}
      />
      <Card.Content>
        {/* Firstname */}
        <View >
          <TextInput
            mode="outlined"
            label={'First Name *'}
            placeholder={'Enter first name'}
            value={houseHoldForm.firstName}
            error={error?.field === initializeHouseHoldOccupantsForm().firstName}
            onChangeText={(value) => {
              handleSet(CreateHouseHoldOccupantsFormEnum.FIRST_NAME, value);
            }}
            onBlur={() => {
              handleSet(CreateHouseHoldOccupantsFormEnum.FIRST_NAME, houseHoldForm.firstName);
            }}
            style={{ ...inputStyle }}
          />
          {error?.field === CreateHouseHoldOccupantsFormEnum.FIRST_NAME && error.errorValue ? (
            <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
          ) : null}
        </View>

        {/* Lastname */}
        <View style={{ ...inputContainerStyle }}>
          <TextInput
            mode="outlined"
            label={'Last Name *'}
            placeholder={'Enter last name'}
            value={houseHoldForm.lastName}
            error={error?.field === initializeHouseHoldOccupantsForm().lastName}
            onChangeText={(value) => {
              handleSet(CreateHouseHoldOccupantsFormEnum.LAST_NAME, value);
            }}
            onBlur={() => {
              handleSet(CreateHouseHoldOccupantsFormEnum.LAST_NAME, houseHoldForm.lastName);
            }}
            style={{ ...inputStyle }}
          />
          {error?.field === CreateHouseHoldOccupantsFormEnum.LAST_NAME && error.errorValue ? (
            <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
          ) : null}
        </View>

        {/* age */}
        <View style={{ ...inputContainerStyle }}>
          <TextInput
            mode="outlined"
            label={'age *'}
            placeholder={'Enter age'}
            value={houseHoldForm.age}
            error={error?.field === initializeHouseHoldOccupantsForm().age}
            onChangeText={(value) => {
              handleSet(CreateHouseHoldOccupantsFormEnum.AGE, value);
            }}
            onBlur={() => {
              handleSet(CreateHouseHoldOccupantsFormEnum.AGE, houseHoldForm.age);
            }}
            style={{ ...inputStyle }}
          />
          {error?.field === CreateHouseHoldOccupantsFormEnum.AGE && error.errorValue ? (
            <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
          ) : null}
        </View>

        {/* income */}
        <View style={{ ...inputContainerStyle }}>
          <TextInput
            mode="outlined"
            label={'income *'}
            placeholder={'Enter income'}
            value={houseHoldForm.income}
            error={error?.field === initializeHouseHoldOccupantsForm().income}
            onChangeText={(value) => {
              handleSet(CreateHouseHoldOccupantsFormEnum.INCOME, value);
            }}
            onBlur={() => {
              handleSet(CreateHouseHoldOccupantsFormEnum.INCOME, houseHoldForm.income);
            }}
            style={{ ...inputStyle }}
          />
          {error?.field === CreateHouseHoldOccupantsFormEnum.INCOME && error.errorValue ? (
            <Text style={{ ...errorTextStyle }}>{error?.errorValue}</Text>
          ) : null}
        </View>
      </Card.Content>
    </Card>
  );
};

export default HouseHoldOccupantsCard;
