import { FlatList, TouchableOpacity, View, Text } from "react-native";
import BaseScreen from "../../../shared/components/base-screen.component";
import React from "react";
import BillCard from "./bill-card";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { theme } from "../../../configs/theme";
import { useNavigation } from "@react-navigation/native";
import { Card, Paragraph, Title } from "react-native-paper";

interface Props {
    payee: string,
    amount: string,
    date: string,
    onPress(): void
}

const PaymentDetailsCard = ({ payee, amount, date, onPress }: Props) => {
    return (
        <>
            <TouchableOpacity style={{ marginBottom: 5 }} onPress={onPress} >
                <MaterialCommunityIcons
                    size={30}
                    name='chevron-left'
                    style={{ color: theme.colors.primary }}
                    type='Feather' />
            </TouchableOpacity>
            <Card>
                <Card.Content style={{ backgroundColor: 'white' }}>
                    <Title>Payment Details</Title>
                    <Paragraph>Payment for: {payee}</Paragraph>
                    <Paragraph>Amount: {'R '+amount}</Paragraph>
                    <Paragraph>Date: {date.substring(0,10)}</Paragraph>
                </Card.Content>
            </Card>
        </>
    );
};

const BillsListScreen = ({ route }: any): React.JSX.Element => {
    const navigation = useNavigation();
    const [searchText, setSearchText] = React.useState<string>('');
    const [filteredData, setFilteredData] = React.useState<any[]>([]);
    const [showDetails, setShowDetails] = React.useState<boolean>(false);

    const [amount, setAmount] = React.useState<string>('');
    const [paidTo, setPaidTo] = React.useState<string>('');
    const [date, setDate] = React.useState<string>('');
  
    const statementsData = route?.params?.data!
    return (
        <BaseScreen showHeader={false}>
            {showDetails ? (
                <PaymentDetailsCard
                    payee={paidTo}
                    amount={amount}
                    date={date}
                    onPress={() => {
                        setShowDetails(false)
                    }} />) :

                <><TouchableOpacity onPress={() => {
                    navigation.navigate('GovPay', {
                        screen: 'Confirmation', params: {
                            data: {
                                reference: "12215-statement", govPayModel: {
                                    icon: null,
                                    description: route?.params?.data[0]?.title
                                }
                            }
                        }
                    });
                }} style={{ alignSelf: 'flex-end', marginBottom: 10, marginRight: 10 }}>
                    <MaterialCommunityIcons
                        size={30}
                        name='plus'
                        style={{ color: theme.colors.primary }}
                        type='Feather' />
                </TouchableOpacity><View style={{ marginTop: 20, marginLeft: 10, marginBottom: 10 }}>
                        <Text style={{ fontSize: 18 }}>Recent bills...</Text>
                    </View><FlatList
                        keyExtractor={(item) => item.id}
                        style={{ height: '80%', margin: 2, marginTop: 5, paddingTop: 5 }}
                        numColumns={1}
                        data={searchText.length > 0 && filteredData.length > 0 ? filteredData : statementsData}
                        renderItem={(result) => (
                            <BillCard description={result.item.title} status={result.item.status} key={result.index} iconLeft={""} iconRight={""} 
                            mainTitle={result.item.amount} subtitle={result.item.date} 
                            onPressCallBack={function (): void {
                                if(result.item.status =='Paid'){
                                    setShowDetails(true);
                                    setAmount(result.item.amount);
                                    setPaidTo(result.item.title);
                                    setDate(result.item.date);
                                }
                                else{
                                    navigation.navigate('GovPay', {
                                        screen: 'Confirmation', params: {
                                            data: {
                                                reference: result?.item?.id,
                                                amount:result?.item?.amount,
                                                govPayModel: {
                                                    icon: null,
                                                    description: result.item.title  
                                                }
                                            }
                                        }
                                    });
                                }
                               
                            }} />
                        )} /></>}
        </BaseScreen>
    );
}
export default BillsListScreen;