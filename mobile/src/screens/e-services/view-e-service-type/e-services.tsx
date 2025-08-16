import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import BaseScreen from '../../../shared/components/base-screen.component';
import { Searchbar } from 'react-native-paper';
import { searchBarStyle } from '../../../shared/styles/styles';
import { EServicesParamList } from '../../../types/types';
import { FlatList } from 'react-native';
import { EServicesCard } from '../components/e-services-card';
import { useGetEServicesByPartnerAndTypeQuery } from '../../../api/e-service-api';
import { RootState } from '../../../redux/store';
import PurchaseEService from './components/purchase-e-service';
import { CreatePurchaseEServiceDto } from '../../../app/core/openapi';

type EServiceScreenRouteProp = RouteProp<EServicesParamList, 'EServiceScreen'>;

export const EServiceScreen = (): React.JSX.Element => {
    const route = useRoute<EServiceScreenRouteProp>();
    const navigation = useNavigation();
    const { partnerId, eserviceTypeId } = route.params;
    const [searchText, setSearchText] = React.useState<string>('');
    const dispatch = useDispatch();
    const [refreshing, setRefreshing] = React.useState(false);
    const user = useSelector((state: RootState) => state.authReducer.user);
    const { data: services = [], isLoading, refetch } = useGetEServicesByPartnerAndTypeQuery({ partnerId, eserviceTypeId });
    const [selectedService, setSelectedService] = React.useState<any | null>(null);
    const [purchaseVisible, setPurchaseVisible] = React.useState(false);

    const openPurchaseDialog = (service: any) => {
        setSelectedService(service);
        setPurchaseVisible(true);
    };

    const closePurchaseDialog = () => {
        setPurchaseVisible(false);
    };

    const handleBuy = () => {
        if (!selectedService || !user) return;

        const paymentData: CreatePurchaseEServiceDto = {
            reference: `REF-${Date.now()}`,
            amount: selectedService.price,
            itemName: selectedService.name,
            emailAddress: user.emailAddress || '',
            userId: user.id || '',
            eserviceId: selectedService.id
        };

        setPurchaseVisible(false);
        navigation.navigate('HandleEServicePayment', {
            data: paymentData,
        });
    };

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

    const handleSearch = (query: string): void => setSearchText(query);

    const filteredServices = React.useMemo(() => {
        return services.filter((service) =>
            service.name.toLowerCase().includes(searchText.toLowerCase())
        );
    }, [services, searchText]);

    return (
        <BaseScreen showHeader={false}>
            <Searchbar
                placeholder='Search...'
                onChangeText={handleSearch}
                value={searchText}
                style={{ ...searchBarStyle }}
            />

            <FlatList
                data={filteredServices}
                keyExtractor={(item) => item.id}
                numColumns={1}
                refreshing={refreshing}
                onRefresh={onRefresh}
                renderItem={({ item }) => (
                    <EServicesCard
                        icon="file-document"
                        title={item.name}
                        description={item.description}
                        price={item.price}
                        benefits={item.benefits}
                        websiteUrl={item.websiteUrl}
                        onPressCallBack={() => openPurchaseDialog(item)}
                        onVisitWebsite={() => {
                            navigation.navigate('WebView', {
                                url: item.websiteUrl,
                                service: item,
                            });
                        }}
                    />
                )}
            />
            <PurchaseEService
                visible={purchaseVisible}
                onConfirm={handleBuy}
                onCancel={closePurchaseDialog}
                title={selectedService?.name}
                description={`Would you like to purchase "${selectedService?.name}" for $${selectedService?.price}?`}
            />
        </BaseScreen>
    );
};
