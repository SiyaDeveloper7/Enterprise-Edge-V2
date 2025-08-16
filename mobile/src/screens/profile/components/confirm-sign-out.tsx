import React from 'react';
import { Dialog, Portal, Button, Text } from 'react-native-paper';

type Props = {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmationSignOut = ({ visible, onConfirm,  onCancel }: Props): React.JSX.Element => {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onCancel}>
        <Dialog.Content>
          <Text variant="bodyLarge">Are you sure you want to sign out?</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onCancel}>Cancel</Button>
          <Button onPress={onConfirm}>Sign Out</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

export default ConfirmationSignOut;