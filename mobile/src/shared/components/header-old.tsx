import React from "react";
import {View, StyleSheet, TouchableOpacity, Text} from "react-native";
import { Image } from "expo-image";
import {Feather, MaterialCommunityIcons} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import {lightTheme, theme} from "../../configs/theme";
import { shadowStyle } from "../styles/styles";

export const HeaderOld = (): React.JSX.Element => {
  const navigation = useNavigation();

  const onBellClicked = (): void => {
    navigation.navigate('Header', { screen: 'Notifications' });
  };

  const onAvatarClicked = (): void => {
    navigation.navigate('Header');
  };

  return (
    <View style={styles.container}>
        <TouchableOpacity>
          <Image 
            source={require('../../../assets/ifp_logo.png')}
            style={{ height: 40, width: 60}}
            contentFit='fill'
          />
            {/* <Text style={{ color: lightTheme.colors.primary, fontSize: 20 }}>LOGO HERE</Text> */}
        </TouchableOpacity>
      
      <View style={styles.emageNotification}>
        <TouchableOpacity onPress={onBellClicked} style={{ marginRight: 10 }}>
          <Feather name="bell" size={30} color={theme.colors.primary} />
        </TouchableOpacity>
      <TouchableOpacity onPress={onAvatarClicked}>
        <MaterialCommunityIcons
            size={42}
            name='account-circle'
            style={{ color: 'green' }}
            type='Feather'
        />
      </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    ...shadowStyle
  },
  image: {
    width: 35,
    height: 35,
  },
  logo: {
    width: 55,
    height: 55,
    marginTop:-10
  },
  emageNotification:{
    width:"25%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: 'center'
  }
});
