import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "./header";
import { theme } from "../../configs/theme";
import { useAppSelector } from "../../redux/store";
import { GetUserDto } from "../../app/core/openapi";
import { AuthModal } from "./auth-modal/auth-modal";

interface BaseScreenProps {
  children?: React.ReactNode;
  showHeader?: boolean;
  shouldBeLoggedIn?: boolean;
  setUser?: React.Dispatch<React.SetStateAction<GetUserDto | undefined>>
}
const BaseScreen = ({ children, showHeader = false, shouldBeLoggedIn = false, setUser }: BaseScreenProps) => {
  const user: GetUserDto | null = useAppSelector((state) => state.authReducer.user);
  const [isLoggedIn, setIsLoggedIn] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (user !== null) {
      setIsLoggedIn(true);
      if (setUser) setUser(user);
    };
  }, [user]);

  return (
    <>
      {showHeader ? <Header /> : null}
      {shouldBeLoggedIn && <AuthModal isLoggedIn={isLoggedIn} />}
      {
        !showHeader
          ? <SafeAreaView style={styles.container}>
            {children}
          </SafeAreaView>
          : <View style={{ ...styles.container, paddingTop: 15 }}>
            {children}
          </View>
      }
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: "100%",
    paddingHorizontal: 10,
    backgroundColor: theme.colors.background
  },
});

export default BaseScreen;
