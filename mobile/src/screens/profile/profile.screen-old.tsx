import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import React, { useState } from 'react';
import BaseScreen from '../../shared/components/base-screen.component';
import { useNavigation } from '@react-navigation/native';
import { Button, Dialog, IconButton, Paragraph, Avatar } from 'react-native-paper';
import { lightTheme } from '../../configs/theme';
import { useAppDispatch } from '../../redux/store';
import { signOut } from '../../redux/features/auth.slice';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProfileScreenOld = () => {
    const navigation = useNavigation();
    const [promptLogout, setPromptLogout] = useState<boolean>(false);

    const handleOpen = () => {
        setPromptLogout(true);
    };

    const handleClose = () => {
        setPromptLogout(false);
    };

    const viewProfile = (): void => {
        navigation.navigate('Header', { screen: 'Account' })
    }

    const menuItems = [
        {
            id: 1,
            text: 'Profile',
            rightIcon: 'account',
            leftIcon: 'chevron-right',
            callback: viewProfile,
        },
        {
            id: 2,
            text: 'Settings',
            rightIcon: 'cog',
            leftIcon: 'chevron-right',
            callback: undefined,
        },
        {
            id: 3,
            text: 'Dark Mode',
            rightIcon: 'opacity',
            leftIcon: null,
            callback: undefined,
        },
        {
            id: 4,
            text: 'Logout',
            rightIcon: 'logout',
            leftIcon: null,
            callback: handleOpen,
        },
    ]

    return (
        <BaseScreen>
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
                    <TouchableOpacity onPress={() => {}}>
                        <Avatar.Icon size={100} icon='account' style={styles.avatar} />
                    </TouchableOpacity>
                </View>
                {
                    menuItems.map((item) => (
                        <TouchableOpacity
                            onPress={item.callback}
                            key={item.id.toString()}
                            style={styles.menuItem}
                            disabled={
                                item.text === 'Dark Mode' || item.text === 'Settings' ? true : false
                            }
                        >
                            <View style={styles.iconLabel}>
                                {!!item.rightIcon && (
                                    <IconButton
                                        onPress={item.callback}
                                        icon={item.rightIcon}
                                    />
                                )}
                                <Text style={{
                                    fontSize: 20,
                                }}>{item.text}</Text>
                            </View>

                            {item.leftIcon ? (
                                <IconButton
                                    icon={item.leftIcon}
                                />
                            ) : (
                                item.id == 3 && <Switch disabled={true}  />
                            )}
                        </TouchableOpacity>
                    ))
                }
            </ScrollView>
            <LogoutPrompt isVisible={promptLogout} handleClose={handleClose} />
        </BaseScreen>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    textTitle: {
        marginTop: 15,
        marginBottom: 20,
    },
    avatar: {
        backgroundColor: lightTheme.colors.primary,
    },
    avatarText: {
        fontSize: 25,
    },
    userProfileSection: {
        marginTop: 20,
        flexDirection: 'column',
        alignItems: 'center',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'transparent',
        borderBottomWidth: 1,
        borderColor: lightTheme.colors.shadow,
    },
    iconLabel: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});

interface LogoutProps {
    isVisible: boolean;
    handleClose: () => void;
}
const LogoutPrompt = (props: LogoutProps) => {
    const { isVisible, handleClose } = props;
    const dispatch = useAppDispatch();
    return (
        <Dialog
            visible={isVisible}
            onDismiss={handleClose}
            style={{ backgroundColor: "#fff" }}
        >
            <Dialog.Title style={{ fontSize: 20, paddingBottom: 5 }}>
                Logout
            </Dialog.Title>

            <Dialog.Content>
                <Paragraph style={{ fontSize: 18 }}>
                    Are You Sure You Want To Logout?
                </Paragraph>
            </Dialog.Content>
            <Dialog.Actions>
                <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
                    <Button onPress={handleClose}>Cancel</Button>
                    <Button
                        onPress={async (): Promise<void> => {
                            dispatch(signOut())
                            await AsyncStorage.clear()
                        }}
                        uppercase={true}
                    >
                        OK
                    </Button>
                </View>
            </Dialog.Actions>
        </Dialog>
    )
}
export default ProfileScreenOld;