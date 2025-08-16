import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { useDispatch } from "react-redux";
import { GetEserviceTypeDto } from '../../../app/core/openapi';
import BaseScreen from '../../../shared/components/base-screen.component';
import { Searchbar } from 'react-native-paper';
import { searchBarStyle } from '../../../shared/styles/styles';
import { EServicesParamList } from '../../../types/types';
import { FlatList } from 'react-native';
import { PartnerCard } from '../components/partner-card';
import { useFindPartnersByEserviceTypeQuery } from '../../../api/partner.api';

type ServiceTypeRouteProp = RouteProp<EServicesParamList, 'ServiceType'>;

export const ViewEServiceTypeScreen = (): React.JSX.Element => {

    const navigation = useNavigation();
    const route = useRoute<ServiceTypeRouteProp>();
    const { serviceType } = route.params;
    const [searchText, setSearchText] = React.useState<string>('');
    const dispatch = useDispatch();
    const [refreshing, setRefreshing] = React.useState(false);
    const handleSearch = (query: string): void => setSearchText(query);
    const { data: partners = [], isLoading, refetch } = useFindPartnersByEserviceTypeQuery(serviceType.id);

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

    const filteredPartners = React.useMemo(() => {
        return partners.filter((p) =>
            p.name.toLowerCase().includes(searchText.toLowerCase())
        );
    }, [partners, searchText]);
    return (
        <BaseScreen showHeader={false}>
            <Searchbar
                placeholder='Search...'
                onChangeText={handleSearch}
                value={searchText}
                style={{ ...searchBarStyle }}
            />
            <FlatList
                data={filteredPartners}
                keyExtractor={(item) => item.id}
                refreshing={refreshing}
                onRefresh={onRefresh}
                renderItem={({ item }) => (
                    <PartnerCard
                        icon={null}
                        title={item.name}
                        partner={item}
                        onPressCallBack={() => {
                            navigation.navigate('EServiceScreen', {
                                partnerId: item.id,
                                eserviceTypeId: serviceType.id
                            });
                        }}
                    />
                )}
            />
        </BaseScreen>
    );
};
