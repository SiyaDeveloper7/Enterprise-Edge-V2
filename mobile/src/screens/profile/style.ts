import { StyleSheet } from "react-native";


export const profileStyles = StyleSheet.create({
    // container: {
    //     padding: 5,
    //     paddingTop: 20,
    //     backgroundColor: theme.colors.white,
    //     height: '100%'
    // },
    header: {
        flexDirection: 'row',
        paddingRight: 0,
    },
    backButton: {
        marginLeft: 10,
        paddingTop: 30,
        paddingRight: 50,
    },
    profileHeaderContainer: {
        // backgroundColor: theme.colors.primary,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        paddingBottom: 20,
        marginBottom: 20,
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 20,
    },
    image: {
        width: 90,
        height: 90,
        borderRadius: 50,
        marginBottom: 20,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    email: {
        fontSize: 16,
        // color: theme.colors.secondary,
    },
    section: {
        // backgroundColor: theme.colors.gray,
        borderRadius: 5,
        marginBottom: 0,
        paddingVertical: 0,
        elevation: 1
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        // borderBottomColor: theme.colors.darkGray,
    },
    rowText: {
        fontSize: 16,
        marginLeft: 20,
        // color: theme.colors.primary,
    },
    button: {
        borderRadius: 5,
        width: '50%',
        alignSelf: 'center',
        marginBottom: 20
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    menuSection: {
        flexGrow: 1,
      },
  });
  