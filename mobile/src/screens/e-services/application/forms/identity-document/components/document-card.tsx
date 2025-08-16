import React from 'react'
import { FileTypeDto } from '../../../../../../models/file-type.dto';
import * as DocumentPicker from 'expo-document-picker';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import { FontAwesome, Feather } from '@expo/vector-icons';
import { theme } from '../../../../../../configs/theme';
import { customCard, shadowStyle } from '../../../../../../shared/styles/styles';
import { FilesDto } from '../../../../../../models/files.dto';
import { FileTypeEnum } from '../../../../../../shared/enums/file-type.enum';
import * as ExpoFileSystem from 'expo-file-system';

type Props = {
  fileType: FileTypeEnum,
  files: FilesDto,
  setFiles: React.Dispatch<React.SetStateAction<FilesDto>>
};

export const DocumentCard = ({ fileType, files, setFiles }: Props): React.JSX.Element => {

  const thisFile: FileTypeDto = resolveFile(fileType, files);

  const pickFile = async () => {
    let upload: DocumentPicker.DocumentPickerResult = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf',
      copyToCacheDirectory: true,
    });
    if (upload.canceled) return;

    const entry: FileTypeDto = {
      fileType: fileType,
      name: upload.assets[0].name,
      uri: upload.assets[0].uri
    }
    if (entry.uri != null) {
      const fileBase64: string = await ExpoFileSystem.readAsStringAsync(entry.uri, {
        encoding: ExpoFileSystem.EncodingType.Base64,
      });
      entry.document = fileBase64;
    }

    setFiles({ ...files, ...resolveFileUpload(fileType, entry) });
  };
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={pickFile}
    >
      {
        thisFile.uri
          ? <FontAwesome name="file-pdf-o" style={styles.icon} />
          : <Feather name="file-plus" style={styles.icon} />
      }
      <Text style={{ textAlign: 'center', marginTop: 10 }} numberOfLines={2}>{thisFile.name ?? thisFile.fileType}</Text>
    </TouchableOpacity>

  );
};

const resolveFileUpload = (type: FileTypeEnum, file: FileTypeDto): any => {
  switch (type) {
    case FileTypeEnum.BIRTH_CERTIFICATE:
      return { birthCertificate: file }
    case FileTypeEnum.MOTHER_ID_COPY:
      return { mothersIdCopy: file }
    case FileTypeEnum.PROOF_OF_RESIDENCE:
      return { proofOfResidence: file }
    case FileTypeEnum.PROOF_OF_INCOME:
      return { proofOfIncome: file }
    default:
      break;
  };
};

const resolveFile = (type: FileTypeEnum, files: FilesDto): FileTypeDto => {
  switch (type) {
    case FileTypeEnum.BIRTH_CERTIFICATE:
      return files.birthCertificate
    case FileTypeEnum.MOTHER_ID_COPY:
      return files.mothersIdCopy
    case FileTypeEnum.PROOF_OF_RESIDENCE:
      return files.proofOfResidence;
    case FileTypeEnum.PROOF_OF_INCOME:
      return files.proofOfIncome
    default:
      return files.birthCertificate
  };
};

const styles = StyleSheet.create({
  card: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    ...customCard('column', '48%', 180),
    ...shadowStyle
  },
  icon: {
    color: theme.colors.inversePrimary,
    fontSize: 40,
    alignSelf: 'center'
  }
});
