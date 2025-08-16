// const ApplyForLoanScreen
import * as React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import { inputContainerStyle, inputStyle, titleStyle } from '../../../shared/styles/styles';
import { TextInput } from 'react-native-paper';
import { LoadingButton } from '../../../shared/components/loading-button';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { DocumentCard } from '../application/forms/identity-document/components/document-card';
import { FileTypeEnum } from '../../../shared/enums/file-type.enum';
import { FilesDto } from '../../../models/files.dto';
import { initializeApplyLoanFiles } from '../application/forms/identity-document/helpers/helper';

const ApplyForLoanScreen = () => {
    const navigation = useNavigation();
    const [files, setFiles] = React.useState<FilesDto>(initializeApplyLoanFiles());
    const [details, setDetails] = useState({
        firstName: '',
        lastname: '',
        idNumber: '',
    });

    const apply = (): void => {
        const valid: boolean = !Object.values(details).some((value: string): boolean => value === '');
        if (!valid) {
            console.log('please enter all fields')
        } else {
            navigation.navigate('Success', { screen: 'Done', params: { message: 'Your application has been received, you will be contacted.' }});
        }
    };
    return (
        <View style={{ marginBottom: 10, padding: 10 }}>

            {/* Heading */}
            <Text style={{ ...titleStyle }}>Biographic Information</Text>

            {/* Firstname */}
            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'First Name *'}
                    placeholder={'Enter first name'}
                    value={details.firstName}
                    onChangeText={(text: string) => {setDetails({...details, firstName: text})}}
                    style={{...inputStyle}}
                />
            </View>

            <View style={{...inputContainerStyle}}>
                <TextInput
                    mode='outlined'
                    label={'Last Name *'}
                    placeholder={'Enter last name'}
                    value={details.lastname}
                    onChangeText={(text: string) => {setDetails({...details, lastname: text})}}
                    style={{...inputStyle}}
                />
            </View>

            <View style={{...inputContainerStyle}}>
                <TextInput
                    keyboardType={'numeric'}
                    mode='outlined'
                    label={'ID Number *'}
                    placeholder={'Enter ID number'}
                    value={details.idNumber}
                    onChangeText={(text: string) => {setDetails({...details, idNumber: text})}}
                    style={{...inputStyle}}
                />
            </View>
            <>
                {/* Heading */}
                <Text style={{ ...titleStyle, marginTop: 10 }}>Upload Documents</Text>

                <View style={styles.container}>
                    <DocumentCard fileType={FileTypeEnum.PROOF_OF_INCOME} files={files} setFiles={setFiles} />
                    <DocumentCard fileType={FileTypeEnum.PROOF_OF_RESIDENCE} files={files} setFiles={setFiles} />
                </View>
            </>
            <LoadingButton  callback={() => {apply()}} label={'Apply'} />
        </View>
    )
}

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
export default ApplyForLoanScreen;
