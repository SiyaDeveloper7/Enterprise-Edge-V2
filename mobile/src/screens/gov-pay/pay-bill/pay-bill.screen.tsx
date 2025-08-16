import { useNavigation } from "@react-navigation/native";
import BaseScreen from "../../../shared/components/base-screen.component";
import React from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { GovPayParamList } from "../../../types/types";
import {  TouchableOpacity, View,StyleSheet } from "react-native";
import { TextInput,Button, Avatar } from "react-native-paper";
type Props = NativeStackScreenProps<GovPayParamList, 'PayBill'>;;
const PayBillScreen = ({ route }: Props): React.JSX.Element => {
    const [reference, setReference] = React.useState('');
    const navigation = useNavigation();

    React.useEffect(() => {
        navigation.setOptions({ headerShown: true,title: 'Bill Payment' })
    }, [])


    const next=()=>{
        if(reference){
            navigation.navigate('GovPay', { screen: 'Confirmation',
            params: { 
                data: {reference:reference,govPayModel:route.params.data} } 
            });
        }
    }

    return (
        <BaseScreen showHeader={false}>
             <View style={styles.container}>
             <Avatar.Icon icon={  'lightbulb'} size={50} style={{ alignSelf: 'center', marginTop: 20, marginBottom: 10 }} />
                <TextInput
                    label={"Reference Number"}
                    mode={'outlined'}
                    style={styles.textInput}
                    onChangeText={text =>  setReference(text)}
                />
                <TouchableOpacity onPress={next} style={{ marginTop: 20, width: '60%', alignSelf: 'center' }}>
                    <Button mode={'contained'}>Next</Button>
                </TouchableOpacity>
            </View>
        </BaseScreen>
    );
}
export default PayBillScreen;
const styles = StyleSheet.create({
    container: {
        width: '95%',
        alignSelf: 'center',
    },
    textInput: {
        marginTop: 5,
        height: 50,
        borderTopEndRadius: 10,
        borderTopStartRadius: 10,
        borderBottomEndRadius: 10,
        borderBottomStartRadius: 10,
        borderBottomWidth: 0,
        backgroundColor: '#ffffff',
        margin: 5
    },
})