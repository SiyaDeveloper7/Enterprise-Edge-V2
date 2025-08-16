import { NativeStackScreenProps } from "@react-navigation/native-stack";
import BaseScreen from "../../../shared/components/base-screen.component";
import WebView from "react-native-webview";
import { LoadingComponent } from "../../../shared/components/loading-component";
import React, { useEffect } from "react";
import { GovPayParamList } from "../../../types/types";
import { useNavigation } from "@react-navigation/native";
import { HandlePaymentModel } from "../../../models/handle-payment.model";
import { PAY_FAST_URL } from "../../../environments/environments";

type Props = NativeStackScreenProps<GovPayParamList, 'HandlePayment'>;
const HandlePaymentScreen = ({ route }: Props) => {
    const [url, setUrl] = React.useState('');
    const navigation = useNavigation()
   useEffect(() => {
        navigation.setOptions({ headerShown: true });
         initiatePayment(route.params.data);
    }, [])

   const initiatePayment=async (input:HandlePaymentModel)=> {
        try {
          const formData = new FormData();
          formData.append('m_payment_id', input.reference);
          formData.append('merchant_id', '10030267');
          formData.append('merchant_key','8db2uh2t3qror');
          formData.append('amount', input.amount.toString());
          formData.append('item_name', input.itemName);
          formData.append('email_address', input.email);
          formData.append('notify_url', PAY_FAST_URL);
        const response = await fetch("https://sandbox.payfast.co.za/eng/process", {
            method: 'POST',
            headers: {
              'Content-Type': 'multipart/form-data',
            },
            body: formData,
          });
      
          if (response.ok) {
            const responseBody = response as any;
            if (responseBody.url) {
                setUrl(responseBody.url)
            } else {
              throw new Error('URL not found in JSON response');
            }
          } else {
            throw new Error('Failed to initiate payment');
          }
        } catch (error) {
          throw new Error('Error');
        }
      }


    return (
        <BaseScreen>
            <WebView
                source={{ uri: url }}
                bounces={false}
                startInLoadingState={true}
                renderLoading={LoadingComponent}
                showsHorizontalScrollIndicator={false}
                scalesPageToFit
                javaScriptEnabled={true}
                domStorageEnabled={true}
                allowFileAccess={true}
                allowUniversalAccessFromFileURLs={true}
                mixedContentMode={'always'}
            />
        </BaseScreen>
    );
};
export default HandlePaymentScreen;