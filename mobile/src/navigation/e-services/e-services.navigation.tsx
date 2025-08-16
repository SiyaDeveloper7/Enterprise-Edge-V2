import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { EServicesParamList } from '../../types/types';
import ViewEServiceScreen from '../../screens/e-services/view-e-service/view-e-service.screen';
import GoBack from '../../shared/components/go-back';
import { theme } from '../../configs/theme';
// import WebViewScreen from '../../screens/e-services/view-e-service/web-view/web-view.screen';
import { ApplicationScreen } from '../../screens/e-services/application/application.screen';
import CheckVotingStationScreen from '../../screens/e-services/components/check-voting-station.screen';
import VotingStationResultsScreen from '../../screens/e-services/components/voting-station-results.screen';
import RegisterToVoteScreen from '../../screens/e-services/components/register-to-vote.screen';
import CheckCreditScoreScreen from '../../screens/e-services/components/check-credit-score.screen';
import ApplyTaxiReliefScreen from "../../screens/e-services/components/apply-taxi-relief.screen";
import RenewVehicleLicenceScreen from '../../screens/e-services/components/renew-vehicle-licence.screen';
import ApplyForLoanScreen from "../../screens/e-services/components/apply-for-loan.screen";
import { IncidentScreen } from '../../screens/e-services/incidents/incident.screen';
import { ReportIncidentScreen } from '../../screens/e-services/incidents/report/report-incident.screen';
import { TrackIncidentReportScreen } from '../../screens/e-services/incidents/track/track-incident.screen';
import { ViewEServiceTypeScreen } from '../../screens/e-services/view-e-service-type/view-e-service-type';
import { EServiceScreen } from '../../screens/e-services/view-e-service-type/e-services';
import HandleEServicePaymentScreen from '../../screens/e-services/view-e-service-type/handle-e-service-payment/handle-e-service-payment';
import { TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from 'react-native-paper';
import WebViewScreen from '../../screens/e-services/view-e-service-type/web-view/web-view.screen';

const Stack = createNativeStackNavigator<EServicesParamList>();

export default function EServicesNavigation(): React.JSX.Element {
     const navigation = useNavigation();
         const generateRandomReference = () => {
        const letters = 'ABCDEFGHTUVWXYZ';
        const numbers = '012345';

        let reference = '';

        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * letters.length);
            reference += letters[randomIndex];
        }

        for (let i = 0; i < 5; i++) {
            const randomIndex = Math.floor(Math.random() * numbers.length);
            reference += numbers[randomIndex];
        }
        reference = 'PAYMNT-' + reference.split('').sort(() => Math.random() - 0.5).join('');

        return reference;
    }
    return (
        <Stack.Navigator
            initialRouteName='Details'
            screenOptions={{
                headerShown: true,
                headerTitleStyle: {
                    color: 'white',
                    fontSize: 16,
                },
                headerStyle: {
                    backgroundColor: theme.colors.primary,
                },
            }}
        >
            <Stack.Screen
                name='Details'
                component={ViewEServiceScreen}
                options={{
                    title: 'Details',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='ServiceType'
                component={ViewEServiceTypeScreen}
                options={{
                    title: 'Providers',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='EServiceScreen'
                component={EServiceScreen}
                options={{
                    title: 'E-Services',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='HandleEServicePayment'
                component={HandleEServicePaymentScreen}
                options={{
                    title: 'Payment',
                    headerShown: true,
                    headerLeft: () => <></>,
                    headerRight: () =>
                        <TouchableOpacity onPress={() => {
                            navigation.navigate('Success', { screen: 'Done', params: { message: 'Payment Completed Successfully. Here is the Payment Ref#' + generateRandomReference() }});
                        }}>
                            <Button mode={'contained'}>Done</Button>
                        </TouchableOpacity>
                }}
            />
            <Stack.Screen
                name='WebView'
                component={WebViewScreen}
                options={{
                    title: 'More Details',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='Application'
                component={ApplicationScreen}
                options={{
                    title: 'Application',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='Incidents'
                component={IncidentScreen}
                options={{
                    title: 'Incidents',
                    headerShown: false
                }}
            />
            <Stack.Screen
                name='ReportIncident'
                component={ReportIncidentScreen}
                options={{
                    title: 'Report Incident',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='TrackIncident'
                component={TrackIncidentReportScreen}
                options={{
                    title: 'Track Incident',
                    headerShown: false
                }}
            />
            <Stack.Screen
                name='CheckVotingStation'
                component={CheckVotingStationScreen}
                options={{
                    title: 'Check Voting Station',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='VotingStationResult'
                component={VotingStationResultsScreen}
                options={{
                    title: 'Voting Station',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='RegisterToVote'
                component={RegisterToVoteScreen}
                options={{
                    title: 'Register To Vote',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='CheckCreditScore'
                component={CheckCreditScoreScreen}
                options={{
                    title: 'Check Credit Score',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='ApplyTaxiRelief'
                component={ApplyTaxiReliefScreen}
                options={{
                    title: 'Apply for Taxi Relief',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='RenewVehicleLicence'
                component={RenewVehicleLicenceScreen}
                options={{
                    title: 'Renew Vehicle Licence',
                    headerLeft: () => <GoBack />,
                }}
            />
            <Stack.Screen
                name='ApplyForLoan'
                component={ApplyForLoanScreen}
                options={{
                    title: 'Apply For A Loan',
                    headerLeft: () => <GoBack />,
                }}
            />
        </Stack.Navigator>
    );
}
