import { Avatar,Card,Paragraph,Text } from "react-native-paper";
import { theme } from "../../../configs/theme";
import React from "react";
import { View,StyleSheet } from "react-native";
import { shadowStyle } from "../../../shared/styles/styles";

const leftIcon = (props: any) => <Avatar.Icon {...props} icon='cash-plus' />
const rightIcon = (status:string) =>
    <View ><Text style={{ ...styles.badge, fontSize: 12, fontWeight: 'bold',
backgroundColor:status =="Paid"?theme.colors.primary:'orange'
 }}> {status}</Text></View>


interface Props {
    iconLeft: string;
    iconRight: string;
    mainTitle: string;
    subtitle: string;
    status: string;
    description: string;
    onPressCallBack(): void
}

const billCard = ({description, mainTitle,subtitle, status,onPressCallBack}:Props) => {
    const title = () => <Text style={{ fontWeight: 'bold' }}>{description}</Text>
    return (
        <View style={{ padding: 5 }}>
            <Card onPress={onPressCallBack} style={[shadowStyle, { backgroundColor: '#ffffff' }]}>
                <Card.Title title={title()}  subtitle={'R '+mainTitle} left={leftIcon} right={()=>rightIcon(status)} />
                <Card.Content >
                    <Paragraph style={{marginLeft:55}}>{subtitle.substring(0,10)}</Paragraph>
                </Card.Content>
            </Card>
        </View>
    );
}
export default billCard;
export const styles = StyleSheet.create({
    badge: {
        flex: 1,
        maxWidth: 80,
        minWidth:50,
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        padding:8,
        fontSize: 11,
        color: 'white',
        marginRight:20
      }
    
})