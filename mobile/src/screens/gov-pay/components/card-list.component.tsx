import React from "react";
import { GovPayCardModel } from "../../../models/gov-pay-card.model";
import { FlatList, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Avatar, Card, Paragraph, Searchbar } from "react-native-paper";
import { theme } from "../../../configs/theme";
import { searchBarStyle, shadowStyle } from "../../../shared/styles/styles";

const leftIcon = (props: any) => <Avatar.Icon {...props} icon='earth' />
const rightIcon = () => <MaterialCommunityIcons
    size={30}
    name='chevron-right'
    style={{ color: 'gray' }}
    type='Feather'
/>
type props = {
    data: GovPayCardModel[],
    onPressCallBack(item: GovPayCardModel): void,
    goBack?(): void
};

const CardList = ({ data, onPressCallBack, goBack }: props): React.JSX.Element => {
    const [searchText, setSearchText] = React.useState('');
    const govPayDataList: GovPayCardModel[] = data?.filter(x => !x.isSideBySide || x.isSideBySide == null);
    const govPayDataSideBySide: GovPayCardModel[] = data?.filter(x => x.isSideBySide);

    const [filteredSide, setFilteredSide] = React.useState<GovPayCardModel[]>([]);
    const [filteredList, setFilteredList] = React.useState<GovPayCardModel[]>([]);
    const handleSearch = (query: string): void => {
        setSearchText(query);
    };

    React.useEffect(() => {
        const side: GovPayCardModel[] = govPayDataSideBySide.filter((item) =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
        );
        const list: GovPayCardModel[] = govPayDataList.filter((item) =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredList(list);
        setFilteredSide(side);
    }, [searchText]);

    const renderListItem = (item: GovPayCardModel) => (
        <View style={{ padding: 5 }}>
            <Card style={{ backgroundColor: 'white', ...shadowStyle }} onPress={() => onPressCallBack(item)}>
                <Card.Title title={item.title} subtitle={item.description} left={leftIcon} right={rightIcon} />
            </Card>
        </View>
    )

    const renderSideBySideItem = (item: GovPayCardModel) => (
        <Card elevation={1} key={item.icon}
            style={{ margin: 5, flex: 1 / 2, width: '50%', height: '100%', borderRadius: 10, backgroundColor: 'white', ...shadowStyle }}
            onPress={() => onPressCallBack(item)}
        >
            <Avatar.Icon icon={item.icon ? item.icon : 'lightbulb'} size={36} style={{ alignSelf: 'center', marginTop: 20, marginBottom: 10 }} />
            <Card.Content>
                <Paragraph style={{ alignSelf: 'center', fontWeight: 'bold', fontSize: 15 }}>{item.title}</Paragraph>
            </Card.Content>
        </Card>
    )

    return (
        <>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {
                    goBack &&
                    <TouchableOpacity onPress={goBack}>
                        <MaterialCommunityIcons
                            size={40}
                            name='chevron-left'
                            style={{ color: theme.colors.primary, marginRight: 2, marginTop: 10 }}
                            type='Feather'
                        />
                    </TouchableOpacity>
                }
                <Searchbar
                    placeholder='Search...'
                    onChangeText={handleSearch}
                    value={searchText}
                    style={{ ...searchBarStyle, width: goBack ? '90%' : '100%' }}
                />
            </View>
            <FlatList
                style={{ marginTop: 10 }}
                data={[
                    searchText.length > 0 && filteredSide.length > 0 ? filteredSide : govPayDataSideBySide,
                    searchText.length > 0 && filteredList.length > 0 ? filteredList : govPayDataList]}
                keyExtractor={(item, index) => `flatlist_${index}`}
                renderItem={({ item, index }) => (
                    <View>
                        <FlatList
                            data={item}
                            renderItem={(innerItem) =>
                                index === 0
                                    ? renderSideBySideItem(innerItem.item)
                                    : renderListItem(innerItem.item)
                            }
                            keyExtractor={(innerItem) => innerItem.icon + innerItem.title}
                            numColumns={index === 0 ? 2 : 1}
                            scrollEnabled
                            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                            ListFooterComponent={() => <View style={{ height: 15 }} />}
                        />
                    </View>
                )}
            />
        </>
    )

}
export default CardList;