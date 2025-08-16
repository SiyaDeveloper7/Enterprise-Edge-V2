import * as Location from 'expo-location';
import React from 'react';

export const useLocation = (): void => {React.useEffect(() => {
        (async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') return;
        })();
    }, []);
};