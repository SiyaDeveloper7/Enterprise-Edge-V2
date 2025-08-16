import React from 'react';
import BaseScreen from '../../shared/components/base-screen.component';
import { FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { EServicesCard } from './components/e-services-card';
import { Button, Searchbar } from 'react-native-paper';
import { searchBarStyle } from '../../shared/styles/styles';
import { FloatingActionButton } from '../../shared/components/fab';
import { useGetEServicesQuery } from '../../api/e-service-api';
import { GetEserviceDto, GetEserviceTypeDto } from '../../app/core/openapi';
import axios from "axios";
import { useDispatch } from "react-redux";
import { setCurrentEServiceId } from "../../redux/features/application.slice";
import { EServiceTypeCard } from './components/e-service-type-card';
import { useGetEServiceTypesQuery } from '../../api/e-service-type.api';

export const EServiceTypeScreen = (): React.JSX.Element => {
    const { data, isLoading, refetch, isError, error } = useGetEServiceTypesQuery();
    const navigation = useNavigation();
    const [searchText, setSearchText] = React.useState<string>('');
    const [filteredData, setFilteredData] = React.useState<GetEserviceTypeDto[]>([]);
    const eServiceTypesData: GetEserviceTypeDto[] = data ?? [];
    const dispatch = useDispatch();
    const [refreshing, setRefreshing] = React.useState(false);
    const onServiceTypeClick = (serviceType: GetEserviceTypeDto): void => {
        navigation.navigate('Services', {
            screen: 'ServiceType',
            params: { serviceType }
        });
    };
    const handleSearch = (query: string): void => setSearchText(query);

    const onRefresh = async () => {
        try {
            setRefreshing(true);
            await refetch().unwrap();
        } catch (error) {
            console.error('Refresh error:', error);
        } finally {
            setRefreshing(false);
        }
    };

    React.useEffect(() => {
        const data: GetEserviceTypeDto[] = eServiceTypesData.filter((item) =>
            item.name.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredData(data);
    }, [searchText]);
    return (
        <BaseScreen showHeader={true}>
            <Searchbar
                placeholder='Search...'
                onChangeText={handleSearch}
                value={searchText}
                style={{ ...searchBarStyle }}
            />

            <FlatList
                keyExtractor={(item) => item.id}
                style={{ height: '80%', margin: 2, marginTop: 5, paddingTop: 5 }}
                numColumns={2}
                refreshing={refreshing}
                onRefresh={onRefresh}
                data={searchText.length > 0 && filteredData.length > 0 ? filteredData : eServiceTypesData}
                renderItem={(result) => (
                    <EServiceTypeCard
                        icon={null}
                        title={result.item.name}
                        onPressCallBack={() => onServiceTypeClick(result.item)}
                    />
                )}
            />
            <FloatingActionButton />
        </BaseScreen>
    );
};
