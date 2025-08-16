import { useNavigation } from "@react-navigation/native";
import BaseScreen from "../../../shared/components/base-screen.component";
import React from "react";
import {  TouchableOpacity, View,StyleSheet } from "react-native";
import { Button, Card, Paragraph, Snackbar, TextInput, Title,Text  } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { GovPayParamList } from "../../../types/types";
import { GetUserDto } from "../../../app/core/openapi";
import { useAppSelector } from "../../../redux/store";
type Props = NativeStackScreenProps<GovPayParamList, 'Confirmation'>;
const Confirmation = ({ route }: Props): React.JSX.Element => {
    const user: GetUserDto | null = useAppSelector((state) => state.authReducer.user);
    const [amount, setAmount] = React.useState(0);
    const [email, setEmail] = React.useState('');
    const [name, setName] = React.useState('');
    const [snackVisible, setSnackVisible] = React.useState<boolean>(false);
    const [snackBarMessage, setSnackBarMessage] = React.useState<string>('');
    const navigation = useNavigation();
    React.useEffect(() => {
        setAmount(route.params.data.amount??0)
        navigation.setOptions({ headerShown: true })
        if(user){
            setName(user.firstName);
            setEmail(user.emailAddress);
        }
    }, [route,user])

    const next=():void=>{
        if(!isNaN(amount)&& amount>0&&email&&name){
            navigation.navigate('GovPay', { screen: 'HandlePayment',params: { data: 
                {itemName:route.params.data.govPayModel?.title,
                     email:email,
                     reference:route.params.data.reference,
                     name:name, 
                    amount:amount
                }} })
        }
        else{
            if(!isNaN(amount)) setSnackBarMessage("Amount must me a number");
            else
                setSnackBarMessage("Fill all required fields...")
            setSnackVisible(true)
        }
      
    }

    return (
        <BaseScreen showHeader={false}>
             <View style={styles.container}>
                <Card style={styles.card}>
                    <Card.Content>
                        <Title>{"Summary"}</Title>
                        <Paragraph>Reference: {route.params.data.reference}</Paragraph>
                        {route.params.data.govPayModel?.title !=null?<Paragraph>Municipality: {route.params.data.govPayModel?.title}</Paragraph>: null}
                        <Paragraph>Name: {name}</Paragraph>
                        <Paragraph>Email: {email}</Paragraph>
                        <Paragraph>Amount: {amount}</Paragraph>
                    </Card.Content>
                </Card>
                <TextInput
                    label={"Amount"}
                    mode={'outlined'}
                    value={amount.toString()}
                    keyboardType='number-pad'
                    style={styles.textInput}
                    onChangeText={text =>  setAmount(Number(text))}
                />
                 <TextInput
                    label={"Name"}
                    mode={'outlined'}
                    value={name}
                    style={styles.textInput}
                    onChangeText={text =>  setName(text)}
                />
                 <TextInput
                    label={"Email"}
                    mode={'outlined'}
                    value={email}
                    keyboardType='email-address'
                    style={styles.textInput}
                    onChangeText={text =>  setEmail(text)}
                />
                <TouchableOpacity onPress={next} style={{ marginTop: 20, width: '70%', alignSelf: 'center' }}>
                    <Button mode={'contained'}>Confirm & Pay</Button>
                </TouchableOpacity>
            </View>
            <Snackbar style={{ backgroundColor: '#0F172A', marginTop: 300 }}
                visible={snackVisible}
                onDismiss={() => setSnackVisible(false)}
                action={{
                    label: 'OK',
                    onPress: () => {
                        // Do something
                    },
                }}>
                <Text style={{ color: '#fff' }}>{snackBarMessage}</Text>
            </Snackbar>

        </BaseScreen>
    );
}
export default Confirmation;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignSelf: 'center',
    },
    textInput: {
        marginTop: 5,
        height: 50,
        width:"90%",
        borderTopEndRadius: 10,
        borderTopStartRadius: 10,
        borderBottomEndRadius: 10,
        borderBottomStartRadius: 10,
        borderBottomWidth: 0,
        backgroundColor: '#ffffff',
        margin: 5,
        alignSelf:'center'
    },
    card: {
        margin: 10,
        elevation: 3, 
        borderRadius: 10,
        backgroundColor:'white'
      },
})