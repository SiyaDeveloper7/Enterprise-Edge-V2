import React from 'react'
import { IncidentCard } from './components/incident-card'
import { Button, Text } from 'react-native-paper';
import BaseScreen from '../../../shared/components/base-screen.component';
import { useNavigation } from '@react-navigation/native';
import { FlatList, TouchableOpacity } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { theme } from '../../../configs/theme';
import { useGetMyIncidentsQuery } from '../../../api/incident.api';
import { GetIncidentDto, GetUserDto } from '../../../app/core/openapi';

export const IncidentScreen = () => {
    const [user, setUser] = React.useState<GetUserDto | undefined>();
    const navigation = useNavigation();
    const { data, isLoading, refetch, isError, error } = useGetMyIncidentsQuery({ userId: user?.id as string }, { skip: !user });

    const handleTrackIncident = (incident: GetIncidentDto): void => {
        navigation.navigate('Services', { screen: 'TrackIncident', params: { incidentId: incident.id } });
    };

    return (
        <BaseScreen shouldBeLoggedIn={true} showHeader={true} setUser={setUser}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10 }}>
                <Entypo name="chevron-small-left" size={35} color={theme.colors.primary} />
                <Text variant='titleMedium'>Reported Incidents</Text>
            </TouchableOpacity>
            <Button
                style={{ borderRadius: 2, alignSelf: 'flex-end', marginRight: 8 }}
                mode='contained'
                onPress={() => navigation.navigate('Services', { screen: 'ReportIncident' })}
            >Report Incident</Button>
            <FlatList
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 250, paddingTop: 20, marginHorizontal: 2}}
                data={data}
                renderItem={(result) => (
                    <IncidentCard
                        incident={result.item}
                        callback={handleTrackIncident}
                    />
                )}
                refreshing={isLoading}
                onRefresh={() => refetch()}
            />
        </BaseScreen>
    );
};