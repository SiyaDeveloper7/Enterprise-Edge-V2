import React from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { theme } from '../../configs/theme';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { GetUserDto } from '../../app/core/openapi';
import { useAppSelector } from '../../redux/store';

type Props = {
  text?: string;
};
export const Header = ({ text }: Props): React.JSX.Element => {
  const user: GetUserDto | null = useAppSelector((state) => state.authReducer.user);
  const navigation = useNavigation();

  const onBellClicked = (): void => {
    // navigation.navigate('Header', { screen: 'Notifications' });
  };

  const onAvatarClicked = (): void => {
    // navigation.navigate('Profile');
  };
  return (
    <>
      <View style={styles.container}>
        <Image
          style={styles.logo}
          source={require('../../../assets/ifp_logo.png')}
          contentFit="contain"
          transition={1000}
        />
        <View style={styles.leftContainer}>
          <TouchableOpacity onPress={onBellClicked} style={{ marginRight: 10 }}>
            <Feather name="bell" size={30} color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onAvatarClicked}>
            <Image
              style={styles.image}
              source="https://cdn-icons-png.flaticon.com/512/219/219983.png"
              contentFit="cover"
              transition={1000}
            />
          </TouchableOpacity>
        </View>
      </View>
      {/* <View style={styles.bottomContainer}>
        <Text variant="titleMedium">Hello {user?.firstName} {user?.lastName}</Text>
        { text && <Text variant="bodySmall">{text}</Text> }
      </View> */}
      <View style={styles.underline}></View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 45,
  },
  image: {
    width: 40,
    height: 40,
  },
  logo: {
    width: 65,
    height: 55,
  },
  leftContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  bottomContainer: {
    flexDirection: 'column',
    paddingHorizontal: 10,
    marginBottom: 5
  },
  underline: {
    backgroundColor: theme.colors.primary,
    height: 5,
  },
});