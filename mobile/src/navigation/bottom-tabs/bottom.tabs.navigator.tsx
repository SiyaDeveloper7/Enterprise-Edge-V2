import * as React from 'react';
import { RootTabParamList } from '../../types/types';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ColorSchemeName, useColorScheme } from 'react-native';
import { darkTheme, lightTheme, theme } from '../../configs/theme';
import HomeScreen from '../../screens/home/home.screen';
import { ProfileScreen } from '../../screens/profile/profile.screen';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import WalletScreen from '../../screens/wallet/wallet.screen';
import GovPayScreen from '../../screens/gov-pay/gov-pay.screen';
import { EServiceTypeScreen } from '../../screens/e-services/e-services.screen';
import StatementsScreen from '../../screens/statements/statements.screen';

const BottomTab = createBottomTabNavigator<RootTabParamList>()
export function BottomTabsNavigation(): React.JSX.Element {
    const colorScheme: ColorSchemeName = useColorScheme();
    return (
        <BottomTab.Navigator
            initialRouteName='Home'
            screenOptions={{
                headerShown: false,
                // tabBarInactiveTintColor: 'white',
                tabBarActiveTintColor:
                    colorScheme === 'dark' ? darkTheme.colors.primary: lightTheme.colors.primary,
                headerStyle: {
                    backgroundColor: 'transparent',
                },
                headerTitleStyle: {
                    color: colorScheme === 'dark' ? 'white' : lightTheme.colors.secondary,
                },
                tabBarShowLabel: true,
                tabBarLabelStyle: {
                    fontWeight: 'bold',
                    fontSize: 12,
                },
                tabBarStyle: {
                    paddingBottom: 10,
                    position: 'absolute',
                    left: 10,
                    right: 10,
                    borderRadius: 15,
                    bottom: 10,
                    height: 60,
                    elevation: 2,
                    shadowOpacity: 0.25,
                    shadowRadius: 5,
                    shadowOffset: { width: 0, height: 10 },
                    backgroundColor: theme.colors.surface,
                },
            }}
        >
            <BottomTab.Screen
                name='Home'
                component={HomeScreen}
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <TabBarIcon name='home' color={color} />,
                }}
            />
            <BottomTab.Screen
                name='EServices'
                component={EServiceTypeScreen}
                options={{
                    title: 'e-Services',
                    tabBarIcon: ({ color }) => <TabBarIcon name='offer' color={color} />,
                }}
            />
           {/* <BottomTab.Screen
                        name='gov_pay'
                        component={GovPayScreen}
                        options={{
                            title: 'Gov Pay',
                            tabBarIcon: ({ color }) => <TabBarIcon name='cash-plus' color={color} />,
                        }}
                    /> */}
            <BottomTab.Screen
                name='Wallet'
                component={WalletScreen}
                options={{
                    title: 'Wallet',
                    tabBarIcon: ({ color }) => <TabBarIcon name='wallet' color={color} />,
                }}
            />
                 <BottomTab.Screen
                name='Statements'
                component={StatementsScreen}
                options={{
                    title: 'Statements',
                    tabBarIcon: ({ color }) => <TabBarIcon name='file-document-multiple-outline' color={color} />,
                }}
            />
            <BottomTab.Screen
                name='Profile'
                component={ProfileScreen}
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <TabBarIcon name='account' color={color} />,
                    tabBarStyle: { display: 'none' },
                }}
            />

        </BottomTab.Navigator>
    )
}

/**
 * You can explore the built-in icon families and icons on the web at https://icons.expo.fyi/
 */
function TabBarIcon(props: {
    name: React.ComponentProps<typeof MaterialCommunityIcons>['name']
    color: string
}): React.JSX.Element {
    return <MaterialCommunityIcons size={25} style={{ marginBottom: -3 }} {...props} />
}