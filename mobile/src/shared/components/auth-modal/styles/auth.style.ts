import { theme } from "../../../../configs/theme";

export const authStyles = {
    scrollView: {
        height: '100%', 
        width:  '100%',
        backgroundColor: theme.colors.background
    },
    logo: {
        width: "80%",
        height: "50%",
        resizeMode: "contain",
    },
    container: {
        position: 'absolute',
        top: '50%',
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: "center",
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
        paddingTop: 20,
        elevation: 5,
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 0 },
        backgroundColor: theme.colors.background,
    },
    inputContainer: {
        width: "95%",
        marginTop: 10,
    },
    input: {
        width: "100%",
        backgroundColor: '#eeeeee'
    },
    error: {
        alignSelf: 'flex-start',
        fontSize: 10, 
        color: 'red' 
    },
    optionsContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent:'space-between',
        alignItems: 'center',
        paddingHorizontal: 8
    },
    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'center',
    },
    loginButton: {
        marginTop: 20,
        width: '50%'
    }
} as any;