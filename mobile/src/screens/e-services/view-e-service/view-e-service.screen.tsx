import * as React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BaseScreen from '../../../shared/components/base-screen.component';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { EServicesParamList } from '../../../types/types';
import { List } from 'react-native-paper';
import { theme } from '../../../configs/theme';
import { useNavigation } from '@react-navigation/native';
import { Menu, MenuTrigger, MenuOptions, MenuOption } from 'react-native-popup-menu';
import { shadowStyle, popupTriggerContainerStyle, popupTriggerIconStyle, popupTriggerTextStyle, popupMenuContainerStyle, popupMenuIconStyle, titleStyle } from '../../../shared/styles/styles';
import { Entypo, FontAwesome6, MaterialIcons } from '@expo/vector-icons';
import { Category, SubCategory } from '../../../app/core/openapi';
import {useDispatch} from "react-redux";
import {setCurrentEServiceId} from "../../../redux/features/application.slice";

type Props = NativeStackScreenProps<EServicesParamList, 'Details'>;

const ViewEServiceScreen = ({ route }: Props): React.JSX.Element => {
    const navigation = useNavigation();
    const { eService } = route.params;
    const dispatch = useDispatch();
    const gotoWeb = (url: string): void => {
        // console.log(url);
        // navigation.navigate('Services', { screen: 'WebView', params: { url } });
    };

    const gotoApply = (subCategory: SubCategory): void => {
        // dispatch(setCurrentEServiceId(eService.id));
        // navigation.navigate('Services', { screen: 'Application', params: { subCategory } });
    };

    return (
        <BaseScreen>
            <ScrollView>
                <Text style={{ ...titleStyle }}>{eService.name}</Text>
                {
                    eService.categories.map((service: Category, i: number) => (
                        <View
                            key={service.name}
                            style={{ ...shadowStyle, marginVertical: 3, padding: 5 }}
                        >
                            <List.Accordion
                                title={service.name}
                                left={(props) => <List.Icon {...props} icon="folder" color={theme.colors.primary} />}
                            >
                                {
                                    service.subs.map((sub: SubCategory, i: number) =>
                                        <View key={i}>
                                            {
                                                sub.canApply
                                                    ? <Menu style={{ ...shadowStyle, marginTop: 15 }}>
                                                        <MenuTrigger>
                                                            <View style={{ ...popupTriggerContainerStyle }}>
                                                                <Text numberOfLines={1} style={{ ...popupTriggerTextStyle }}>{sub.name}</Text>
                                                                <Entypo name="triangle-right" style={{ ...popupTriggerIconStyle }} />
                                                            </View>
                                                        </MenuTrigger>
                                                        <MenuOptions>
                                                            <MenuOption
                                                                style={{ borderBottomWidth: 0.7, marginVertical: 5 }}
                                                                onSelect={() => gotoWeb(sub.url)}
                                                            >
                                                                <View style={{ ...popupMenuContainerStyle }}>
                                                                    <Text>Visit</Text>
                                                                    <MaterialIcons name="open-in-new" style={{ ...popupMenuIconStyle }} />
                                                                </View>
                                                            </MenuOption>
                                                            <MenuOption
                                                                style={{ borderBottomWidth: 0.7, marginVertical: 5 }}
                                                                onSelect={() => gotoApply(sub)}
                                                            >
                                                                <View style={{ ...popupMenuContainerStyle }}>
                                                                    <Text>Apply for {sub.name.toLowerCase()}</Text>
                                                                    <FontAwesome6 name="file-pen" style={{ ...popupMenuIconStyle, fontSize: 14 }} />
                                                                </View>
                                                            </MenuOption>
                                                        </MenuOptions>
                                                    </Menu>
                                                    : <TouchableOpacity
                                                        onPress={() => {
                                                            if (sub.url) {
                                                                gotoWeb(sub.url);
                                                            }
                                                            else {
                                                                gotoWeb(sub.url);
                                                            }
                                                        }}
                                                        style={{ ...shadowStyle, marginTop: 15 }}
                                                    >
                                                        <View style={{ ...popupTriggerContainerStyle }}>
                                                            <Text numberOfLines={1} style={{ ...popupTriggerTextStyle }}>{sub.name}</Text>
                                                            <Entypo name="triangle-right" style={{ ...popupTriggerIconStyle }} />
                                                        </View>
                                                    </TouchableOpacity>
                                            }
                                        </View>
                                    )
                                }
                            </List.Accordion>
                        </View>
                    ))
                }
            </ScrollView>
        </BaseScreen>
    );
};

const styles = StyleSheet.create({
    header: {
        fontWeight: '400',
        fontSize: 20,
        marginBottom: 10,
    },
})

export default ViewEServiceScreen;
