import React from 'react'
import BaseScreen from '../../../shared/components/base-screen.component'
import { UserBiographicsForm } from './forms/user-biographics/user-biographics-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { IdentityDocumentForm } from './forms/identity-document/identity-document.form';
import { UserBiographicsFormDto } from '../../../models/forms/user-biographics-form.dto';
import { EServicesParamList } from '../../../types/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserGeographicsFormDto } from '../../../models/forms/user-geographics-form.dto';
import { UserGeographicsForm } from './forms/user-geographics/user-geographics-form';
import { FilesDto } from '../../../models/files.dto';
import { HandlePaymentModel } from '../../../models/handle-payment.model';
import { useNavigation } from '@react-navigation/native';
import { initializeFiles } from './forms/identity-document/helpers/helper';
import { initializeUserBiographicsForm } from './forms/user-biographics/helpers/helper';
import { initializeUserGeographicsForm } from './forms/user-geographics/helpers/helper';
import { LoadingButton } from '../../../shared/components/loading-button';
import { mapUserObject } from '../../../shared/utils/utils';
import { useAppSelector } from "../../../redux/store";
import { CreateEServiceApplicationDto, CreateSupportingDocumentDto } from '../../../app/core/openapi';
import { useApplyForEServiceMutation } from '../../../api/e-service-api';

type Props = NativeStackScreenProps<EServicesParamList, 'Application'>

export const ApplicationScreen = ({ route }: Props) => {

  const { subCategory } = route.params;
  const navigation = useNavigation();

  const [userBiographicsForm, setUserBiographicsForm] = React.useState<UserBiographicsFormDto>(initializeUserBiographicsForm());
  const [userGeographicsForm, setUserGeographicsForm] = React.useState<UserGeographicsFormDto>(initializeUserGeographicsForm());
  const [files, setFiles] = React.useState<FilesDto>(initializeFiles());
  const eserviceId = useAppSelector((state) => state.eserviceReducer.currentEServiceId);
  const user = useAppSelector((state) => state.authReducer.user);
  const [createApplication, { error: applicationError, isLoading, isSuccess}] = useApplyForEServiceMutation();

  const handleSubmit = async (): Promise<void> => {
    const user = mapUserObject(userBiographicsForm, userGeographicsForm);
    const pay: HandlePaymentModel = {
      amount: '' + subCategory.price,
      name: 0,
      reference: user.idNumber,
      email: user.emailAddress,
      itemName: 'ID Application'
    };
    const documents: CreateSupportingDocumentDto[] = [
      {
        name: files.birthCertificate.name!!,
        type: files.birthCertificate.fileType,
        document: files.birthCertificate.document!!
      },
      {
        name: files.mothersIdCopy.name!!,
        type: files.mothersIdCopy.fileType,
        document: files.mothersIdCopy.document!!
      },
      {
        name: files.proofOfResidence.name!!,
        type: files.proofOfResidence.fileType,
        document: files.proofOfResidence.document!!
      }
    ];

    const applicationDto: CreateEServiceApplicationDto = {
      userId: user.id ?? 'c364eb48-307d-41bb-bf4b-6fe62fb38216',
      //@ts-ignore
      eserviceId: eserviceId!!,
      supportingDocuments: documents,
    }
    await createApplication(applicationDto).then((res) => {
      console.log(res)
    })
    navigation.navigate('GovPay', { screen: 'HandlePayment', params: { data: pay } })
  };

  return (
    <BaseScreen>
      <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
        <UserBiographicsForm userBiographicsForm={userBiographicsForm} setUserBiographicsForm={setUserBiographicsForm} />
        <UserGeographicsForm userGeographicsForm={userGeographicsForm} setUserGeographicsForm={setUserGeographicsForm} />
        <IdentityDocumentForm files={files} setFiles={setFiles} />
        <LoadingButton label={'Submit'} callback={handleSubmit} />
      </KeyboardAwareScrollView>
    </BaseScreen>
  );
};
