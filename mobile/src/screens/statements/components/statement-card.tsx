import React from "react";
import { TouchableOpacity ,StyleSheet} from "react-native";
import { customCard, shadowStyle } from "../../../shared/styles/styles";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { theme } from "../../../configs/theme";
import { Paragraph } from "react-native-paper";


type props = {
    icon: any,
    title: string,
    onPressCallBack(): void
  };
  
  export const StatementCard = ({ icon, title, onPressCallBack }: props): React.JSX.Element => {
    return (
      <TouchableOpacity
        style={{ ...customCard('column'), ...shadowStyle, margin: 5 }}
        onPress={onPressCallBack}
      >
        <MaterialCommunityIcons
          name={icon ? icon as any : 'lightbulb'}
          size={40}
          style={{ alignSelf: 'center' }}
          color={theme.colors.primary}
        />
        <Paragraph style={style.text}>{title}</Paragraph>
      </TouchableOpacity>
    );
  };
  
  const style = StyleSheet.create({
    text: {
      textAlign: 'center',
      fontWeight: '500',
      fontSize: 15,
      marginTop: 10
    }
  });