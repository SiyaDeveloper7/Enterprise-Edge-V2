import { theme } from "../../configs/theme";

export const inputContainerStyle = {
    marginVertical: 5,
};

export const inputStyle = {
    height: 40,
};

export const errorTextStyle = {
    color: theme.colors.error,
};

export const customCard = (flexDirection: 'column' | 'row', width?: number | string, height?: number | string): any => {
    let result: any = {
        flexDirection,
        borderRadius: 10,
        padding: 10,
        backgroundColor: theme.colors.surface,
    };
    if (width) result = { ...result, width };
    else result = { ...result, flex: 1 };
    if (height) result = { ...result, height };
    return result;
};

export const shadowStyle = {
    elevation: 2,
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 1 },
} as any;

export const titleStyle = {
    fontSize: 20,
    // fontFamily: 'montserrat',
    color: 'gray',
    marginBottom: 5
} as any;

export const popupTriggerContainerStyle = {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.inversePrimary,
    marginRight: 15,
    paddingBottom: 5
} as any;

export const popupTriggerTextStyle = {
    fontSize: 16,
    width: '90%'
} as any;

export const popupTriggerIconStyle = {
    fontSize: 22,
    color: theme.colors.inversePrimary
} as any;


export const popupMenuContainerStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
} as any;

export const popupMenuIconStyle = {
    fontSize: 18,
    color: theme.colors.inversePrimary
} as any;

export const searchBarStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginTop: -10,
    borderRadius: 5,
    backgroundColor: 'rgb(229,228,228)',
    ...shadowStyle
};