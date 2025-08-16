import React from 'react';
import { Snackbar } from 'react-native-paper';

type Props = {
  visible: boolean;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
  message: string;
  buttonLabel: string;
}

export const CustomSnackbar = ({ visible, setVisible, message, buttonLabel }: Props): React.JSX.Element => {
  return (
    <Snackbar
      visible={visible}
      onDismiss={() => setVisible(false)}
      duration={5000}
      action={{
        label: buttonLabel,
        onPress: () => setVisible(false)
      }}>
      {message}
    </Snackbar>
  );
};