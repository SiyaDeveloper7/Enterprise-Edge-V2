import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import BaseScreen from '../../../../shared/components/base-screen.component';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { EServicesParamList } from '../../../../types/types';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../redux/store';
import { CreatePurchaseEServiceDto } from '../../../../app/core/openapi';
import { LoadingComponent } from '../../../../shared/components/loading-component';
import { Button } from 'react-native-paper';

type Props = NativeStackScreenProps<EServicesParamList, 'WebView'>;

const WebViewScreen = ({ route }: Props) => {
    const { url, service } = route.params;
    const navigation = useNavigation();
    const user = useSelector((state: RootState) => state.authReducer.user);

    // const handleBuy = () => {
    //     const paymentData: CreatePurchaseEServiceDto = {
    //         reference: `REF-${Date.now()}`,
    //         amount: 300,
    //         itemName: service.name,
    //         emailAddress: user?.emailAddress || '',
    //         userId: user?.id || '',
    //         eserviceId: service.id
    //     };

    //     navigation.navigate('HandleEServicePayment', {
    //         data: paymentData
    //     });
    // };

    return (
        <BaseScreen>
            <WebView
                source={{ uri: url }}
                bounces={false}
                startInLoadingState
                renderLoading={LoadingComponent}
                javaScriptEnabled
                domStorageEnabled
                mixedContentMode="always"
                style={{ flex: 1 }}
            />
            {/* <View style={styles.buttonContainer}> */}
      {/* <Button
        mode="contained"
        onPress={() => navigation.goBack()}
        style={styles.cancelButton}
        labelStyle={styles.buttonText}
      >
        Cancel
      </Button>
      <Button
        mode="contained"
        onPress={handleBuy}
        style={styles.buyButton}
        labelStyle={styles.buttonText}
      >
        Buy
      </Button>
    </View> */}
        </BaseScreen>
    );
};

const styles = StyleSheet.create({
    buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
  cancelButton: {
    flex: 1,
    marginRight: 8,
    backgroundColor: '#ccc',
     borderRadius: 5,
  },
  buyButton: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: 'rgb(254, 0, 0)',
     borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default WebViewScreen;
