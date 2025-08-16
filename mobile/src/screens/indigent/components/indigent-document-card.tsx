import React from "react";
import { TouchableOpacity,StyleSheet } from "react-native";
import { FileTypeDto } from "../../../models/file-type.dto";
import { IndigentFilesDto } from "../../../models/indigent-file.dto";
import { FileTypeEnum } from "../../../shared/enums/file-type.enum";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { customCard, shadowStyle } from "../../../shared/styles/styles";
import { theme } from "../../../configs/theme";
import { Text } from "react-native-paper";
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';

type Props = {
    fileType: FileTypeEnum,
    files: IndigentFilesDto,
    setFiles: React.Dispatch<React.SetStateAction<IndigentFilesDto>>
  };
  
  export const IndigentDocumentCard = ({ fileType, files, setFiles }: Props): React.JSX.Element => {
  
    const thisFile: FileTypeDto = resolveFile(fileType, files);
  
    const pickFile = async () => {
      let upload = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });
    
      if (upload.canceled) return;
    
      const fileAsset = upload.assets[0];
  
      const base64 = await FileSystem.readAsStringAsync(fileAsset.uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
    
      const mimeType = fileAsset.mimeType || 'application/pdf';
      const base64Document = `data:${mimeType};base64,${base64}`;
    
      const entry: FileTypeDto = {
        fileType: fileType,
        name: fileAsset.name,
        uri: fileAsset.uri,
        document: base64Document,
      };
    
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
      case FileTypeEnum.ID_COPY:
        return { idCopy: file }
      case FileTypeEnum.PROOF_OF_INCOME:
        return { proofOfIncome: file }
      case FileTypeEnum.CONSENT_FOR_INCOME_VERIFICATION:
        return { consentForIncomeVerification: file }
      default:
        break;
    };
  };
  
  const resolveFile = (type: FileTypeEnum, files: IndigentFilesDto): FileTypeDto => {
    switch (type) {
      case FileTypeEnum.ID_COPY:
        return files.idCopy
      case FileTypeEnum.PROOF_OF_INCOME:
        return files.proofOfIncome
      case FileTypeEnum.CONSENT_FOR_INCOME_VERIFICATION:
        return files.consentForIncomeVerification
      default:
        return files.idCopy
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