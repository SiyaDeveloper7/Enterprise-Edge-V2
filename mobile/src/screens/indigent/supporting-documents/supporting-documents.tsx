import React, { useEffect } from "react";
import BaseScreen from "../../../shared/components/base-screen.component";
import { useNavigation } from "@react-navigation/native";
import { FileTypeEnum } from "../../../shared/enums/file-type.enum";
import { View, StyleSheet } from "react-native";
import { Button, Text } from "react-native-paper";
import { titleStyle } from "../../../shared/styles/styles";
import { initializeIndigentFiles } from "../helpers/helper";
import { IndigentFilesDto } from "../../../models/indigent-file.dto";
import { IndigentDocumentCard } from "../components/indigent-document-card";
import { useAppSelector } from "../../../redux/store";
import { getDemographics, getHouseHoldOccupants, getSpouseInfo } from "../../../redux/features/indigent.slice";
import { useCreateDocumentMutation, useCreateIndigentMutation, useCreateOccupantMutation } from "../../../api/indigent.api";
import { CreateHouseHoldOccupantDto, CreateSupportingDocumentDto, GetHouseHoldOccupantDto } from "../../../app/core/openapi";

const SupportingDocuments = (): React.JSX.Element => {
    const demographics = useAppSelector((state) => getDemographics(state));
    const occupants = useAppSelector((state) => getHouseHoldOccupants(state));
    const spouseInfo = useAppSelector((state) => getSpouseInfo(state));
    const navigation = useNavigation();
    const [files, setFiles] = React.useState<IndigentFilesDto>(initializeIndigentFiles());
    const [createIndigent, { error: indigentError, isLoading: indigentLoading, isSuccess: indigentSuccess}] = useCreateIndigentMutation();
    const [createDocument, { error: docError, isLoading: docLoading, isSuccess: docSuccess}] = useCreateDocumentMutation();
    const [createOccupant, { error: occuError, isLoading: occuLoading, isSuccess: occuSuccess}] =useCreateOccupantMutation();

    const create=async ()=>{
        const input =spouseInfo??demographics
        const result = await createIndigent({...input,totalHouseHoldIncome:calculateTotalIncome(occupants! )});
        if('data' in result) createOccupants(result?.data?.id);
    }

    const createOccupants=async (id: string)=>{
        occupants?.forEach(async (item)=>{
            const result = await createOccupant({...item,indigentId:id});
            if('data' in result)
                createDocuments(id);
        })
        
    }

    const createDocuments=async(indigentId: string)=>{
        const documents: CreateSupportingDocumentDto[] = [
            {
              name: files.idCopy.name!!,
              type: files.idCopy.fileType,
              document: files.idCopy.document!!,
              indigentId
            },
            {
              name: files.proofOfIncome.name!!,
              type: files.proofOfIncome.fileType,
              document: files.proofOfIncome.document!!,
              indigentId
            },
            {
              name: files.consentForIncomeVerification.name!!,
              type: files.consentForIncomeVerification.fileType,
              document: files.consentForIncomeVerification.document!!,
              indigentId
            }
          ];
          const result = await createDocument(documents);
          if('data' in result) navigation.navigate('Success', { screen: 'Done', params: { message: 'Indigent application completed...' }});
    }

    const calculateTotalIncome = (incomeArray:CreateHouseHoldOccupantDto[]) => {
        if (!incomeArray || incomeArray.length === 0) {
          return '0';
        }
        const totalIncome = incomeArray.reduce((accumulator, currentValue) => {
          const incomeValue = parseFloat(currentValue.income) || 0;
          return accumulator + incomeValue;
        }, 0);
        return totalIncome.toFixed(2).toString(); 
      };
      

    return (
        <BaseScreen showHeader={false}>
            <>
                {/* Heading */}
                <Text style={{ ...titleStyle, marginTop: 10 }}>Upload Supporting Documents</Text>

                <View style={styles.container}>
                    <IndigentDocumentCard  fileType={FileTypeEnum.ID_COPY} files={files} setFiles={setFiles} />
                    <IndigentDocumentCard fileType={FileTypeEnum.PROOF_OF_INCOME} files={files} setFiles={setFiles} />
                    <IndigentDocumentCard fileType={FileTypeEnum.CONSENT_FOR_INCOME_VERIFICATION} files={files} setFiles={setFiles} />
                </View>
                <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingBottom: 10
            }}>
                <Button style={styles.nextButton} onPress={()=>{navigation.navigate("Indigent",{screen:'HouseholdOccupants'})}}>
                    Prev
                </Button>
                <Button style={styles.nextButton} onPress={async ()=>{await create()}} >
                    Save
                </Button>
            </View>
            </>
        </BaseScreen>

    );
};

export default SupportingDocuments;
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '80%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        rowGap: 15,
        columnGap: 14,
        padding: 5
    },
    nextButton: {
        paddingTop: 10,
        paddingBottom: 10,
        fontSize: 20
    },
});


