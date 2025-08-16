import React from 'react'
import { Button } from 'react-native-paper';
import { StyleSheet } from 'react-native';

type Props = {
    label: string;
    callback(): void;
    loading?: boolean;
    style?: any,
}

export const LoadingButton = ({ label, style, loading = false, callback }: Props) => (
    <Button
        mode='contained'
        loading={loading}
        onPress={callback}
        style={{...styles.button, ...style}}
    >
        {label}
    </Button>
);

const styles = StyleSheet.create({
    button: {
        width: 'auto',
        alignSelf: 'center',
        marginVertical: 20,
        paddingHorizontal: 20
    }
});