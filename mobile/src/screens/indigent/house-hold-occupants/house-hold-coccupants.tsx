import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View,StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import HouseHoldOccupantsCard from '../components/house-hold-occupants-card.component';
import BaseScreen from '../../../shared/components/base-screen.component';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../../configs/theme';
import { Button } from 'react-native-paper';
import { titleStyle } from '../../../shared/styles/styles';
import { CreateHouseHoldOccupantDto, MaritalStatusEnum } from '../../../app/core/openapi';
import { initializeHouseHoldOccupantsForm } from '../helpers/helper';
import { useAppDispatch, useAppSelector } from '../../../redux/store';
import { getDemographics, setHouseHoldOccupants } from '../../../redux/features/indigent.slice';



const HouseHoldOccupants = (): React.JSX.Element => {
  const biographic = useAppSelector((state) => getDemographics(state));
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const [occupants, setOccupants] = useState([{ id: 0 }]); 
  const [occupantList, setOccupantList] = useState<CreateHouseHoldOccupantDto[]>([initializeHouseHoldOccupantsForm()]); 

  const addCard = () => {
    const newOccupantList = initializeHouseHoldOccupantsForm();
    const newOccupant = { id: occupants.length + 1 };
    setOccupantList([...occupantList,newOccupantList])
    setOccupants([...occupants, newOccupant]);
  };

  const removeCard = (id: number) => {
    const updatedOccupantList = occupantList.filter((occupant) => occupant != occupantList[id]);
    const updatedOccupants = occupants.filter((occupant) => occupant.id !== id);
    setOccupants(updatedOccupants);
    setOccupantList(updatedOccupantList);
  };

  return (
    <BaseScreen showHeader={false}>
      <View style={{height:'90%'}}>
        {/* Heading */}
        <Text style={{ ...titleStyle }}>Household Occupants Information</Text>
        <ScrollView style={{ marginBottom: 60 }} showsVerticalScrollIndicator={false}>
          {/* Render existing cards */}
          {occupants.map((occupant) => (
            <HouseHoldOccupantsCard
              key={occupant.id}
              onRemove={() => { removeCard(occupant.id) }}
              returnItem={(res: CreateHouseHoldOccupantDto)=>{occupantList[occupant.id] =res}}
            />
          ))}

          {/* Add button */}
          <TouchableOpacity style={{ alignContent: "center", width: '100%' }} onPress={addCard}>
            <MaterialCommunityIcons
              size={20}
              name='plus'
              style={{ color: theme.colors.primary,alignSelf:'flex-end' }}
              type='Feather'
            />
          </TouchableOpacity>
        </ScrollView>

      </View>
      <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingBottom: 10
            }}>
                <Button style={styles.nextButton} onPress={()=>{
                  if(biographic?.maritalStatus == MaritalStatusEnum.Single) navigation.navigate("Indigent",{screen:'Demographics'})
                  else navigation.navigate("Indigent",{screen:'SpouseInfo'})
                  }}>
                    Prev
                </Button>
                <Button style={styles.nextButton} onPress={()=>{
                  dispatch(setHouseHoldOccupants(occupantList));
                  navigation.navigate("Indigent",{screen:'SupportingDocuments'})}} >
                    Next
                </Button>
            </View>
    </BaseScreen>

  );
};

export default HouseHoldOccupants;
const styles = StyleSheet.create({

  nextButton: {
      paddingTop: 10,
      paddingBottom: 10,
      fontSize: 20
  },
});