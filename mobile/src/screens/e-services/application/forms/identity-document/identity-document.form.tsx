import React from 'react';
import { View, StyleSheet, Text } from 'react-native'
import { UserBiographicsFormDto } from '../../../../../models/forms/user-biographics-form.dto';
import { FileTypeEnum } from '../../../../../shared/enums/file-type.enum';
import { DocumentCard } from './components/document-card';
import { FilesDto } from '../../../../../models/files.dto';
import { Button } from 'react-native-paper';
import { titleStyle } from '../../../../../shared/styles/styles';
import { useNavigation } from '@react-navigation/native';
import { HandlePaymentModel } from '../../../../../models/handle-payment.model';
import { LastLevel } from '../../../../../models/e-service.model';

type Props = {
  files: FilesDto,
  setFiles: React.Dispatch<React.SetStateAction<FilesDto>>
};

export const IdentityDocumentForm = ({ files, setFiles }: Props) => {


  return (
    <>
      {/* Heading */}
      <Text style={{ ...titleStyle, marginTop: 10 }}>Upload Documents</Text>

      <View style={styles.container}>
        <DocumentCard fileType={FileTypeEnum.BIRTH_CERTIFICATE} files={files} setFiles={setFiles} />
        <DocumentCard fileType={FileTypeEnum.MOTHER_ID_COPY} files={files} setFiles={setFiles} />
        <DocumentCard fileType={FileTypeEnum.PROOF_OF_RESIDENCE} files={files} setFiles={setFiles} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 15,
    columnGap: 14,
    padding: 5
  },
});