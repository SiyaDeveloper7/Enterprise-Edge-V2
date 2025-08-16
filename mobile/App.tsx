import { StatusBar } from 'expo-status-bar';
import { ColorSchemeName, useColorScheme } from 'react-native';
import {ActivityIndicator, PaperProvider} from 'react-native-paper';
import { darkTheme, lightTheme } from './src/configs/theme';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import IndexNavigation from './src/navigation/index.navigation';
import { Provider as ReduxProvider } from 'react-redux';
import { persistor, store } from './src/redux/store';
import { MenuProvider } from 'react-native-popup-menu';
import React, {useEffect, useState} from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import axios from 'axios';
import { useLocation } from './src/shared/hooks/useLocation';

export default function App(): React.JSX.Element {
  const colorScheme: ColorSchemeName = useColorScheme();
  const theme = colorScheme == 'light' ? lightTheme : darkTheme;
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use((config) => {
      setLoading(true);
      console.log('loading')
      return config;
    }, (error) => {
      setLoading(false);
      return Promise.reject(error);
    });

    const responseInterceptor = axios.interceptors.response.use((response) => {
      setLoading(false);
      return response;
    }, (error) => {
      setLoading(false);
      return Promise.reject(error);
    });

    return (): void => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    }
  }, []);

  useLocation();

  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <PaperProvider theme={theme}>
          <MenuProvider>
            <SafeAreaProvider>
              { loading ? <ActivityIndicator size={'large'} color={'#0000ff'} />: <IndexNavigation />}
              <StatusBar style={'dark'} />
            </SafeAreaProvider>
          </MenuProvider>
        </PaperProvider>
      </PersistGate>
    </ReduxProvider>
  );
  
};