import * as React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Avatar, Card } from 'react-native-paper';
import { shadowStyle } from '../../../shared/styles/styles';
import { useNavigation } from "@react-navigation/native";

const WalletCard = (): React.JSX.Element => {
    const navigation = useNavigation();
    const onTopUoClicked = () => {
        /**
         * TODO: navigate to payment screen
         */
        navigation.navigate('GovPay', {
            screen: 'HandlePayment', params: {
                data: {
                    amount: 100,
                    name: 'Ezile',
                    reference: 'ref',
                    email: 'ezilemdodana@gmail.com',
                    itemName: 'Airtime'
                }
            }
        })
    };

    return (
        <>
            <Card style={[styles.container, shadowStyle, { backgroundColor: '#ffffff' }]}>
                <Card.Content>
                    <Text>Current balance</Text>
                    <View style={{ display: 'flex', flexDirection: 'row', paddingTop: 10 }}>
                        <Text style={{ fontSize: 30, fontWeight: 'bold' }}>R0</Text>
                        <Text style={{ fontSize: 20, marginTop: 10, fontWeight: 'bold' }}>.00</Text>
                    </View>
                </Card.Content>
                <View style={styles.icons}>
                    <TouchableOpacity>
                        <View style={styles.textAndIcon}>
                            <Avatar.Icon icon='send' size={45} />
                            <Text>Send</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <View style={styles.textAndIcon}>
                            <Avatar.Icon icon='book-arrow-down' size={45} />
                            <Text>Receive</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onTopUoClicked}>
                        <View style={styles.textAndIcon}>
                            <Avatar.Icon icon='cash-plus' size={45} />
                            <Text>Top up</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <View style={styles.textAndIcon}>
                            <Avatar.Icon icon='dots-horizontal' size={45} />
                            <Text>More</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </Card>
            <View style={{ marginTop: 50, marginLeft: 10 }}>
                <Text style={{ fontSize: 18 }}>Recent wallet transactions</Text>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        margin: 10,
        height: 180
    },
    /**
     * TODO: minor modification needed
     */
    icons: {
        position: 'absolute',
        top: 140,
        display: 'flex',
        flexDirection: 'row',
        margin: 10,
        justifyContent: 'space-around',
        alignItems: 'center',
        flex: 1,
        alignSelf: 'center',
        width: '100%',
        ...shadowStyle
    },
    textAndIcon: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    }
});
export default WalletCard;