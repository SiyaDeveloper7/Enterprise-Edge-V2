// import * as React from 'react';
// import BaseScreen from '../../../../shared/components/base-screen.component';
// import { NativeStackScreenProps } from "@react-navigation/native-stack";
// import { EServicesParamList } from '../../../../types/types';
// import { WebView } from 'react-native-webview';
// import { LoadingComponent } from '../../../../shared/components/loading-component';

// type Props = NativeStackScreenProps<EServicesParamList, 'WebView'>;

// const WebViewScreen = ({ route }: Props) => {
//     const { url } = route.params;
//     return (
//         <BaseScreen>
//             <WebView
//                 source={{ uri: url }}
//                 bounces={false}
//                 startInLoadingState={true}
//                 renderLoading={LoadingComponent}
//                 showsHorizontalScrollIndicator={false}
//                 scalesPageToFit
//                 javaScriptEnabled={true}
//                 domStorageEnabled={true}
//                 allowFileAccess={true}
//                 allowUniversalAccessFromFileURLs={true}
//                 mixedContentMode={'always'}
//             />
//         </BaseScreen>
//     );
// };
// export default WebViewScreen;