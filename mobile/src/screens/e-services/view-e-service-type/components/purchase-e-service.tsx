import React from 'react';
import { Dialog, Portal, Button, Text } from 'react-native-paper';
import { StyleSheet, Modal } from 'react-native';
import { theme } from '../../../../configs/theme';

type Props = {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  description?: string;
};

const PurchaseEService = ({ visible, onConfirm, onCancel, title, description }: Props): React.JSX.Element => {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onCancel}
    >
      <Dialog visible={visible} onDismiss={onCancel} style={{ borderRadius: 10, backgroundColor: 'white'}}>
        <Dialog.Title style={styles.dialogTitle}>{title}</Dialog.Title>
        <Dialog.Content>
          <Text style={styles.dialogDescription}>{description || 'No description available.'}</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onCancel}  style={{ borderRadius: 4 }}>Cancel</Button>
          <Button onPress={onConfirm} style={{ borderRadius: 4 }}>Buy</Button>
        </Dialog.Actions>
      </Dialog>
    </Modal>
  );
};

const styles = StyleSheet.create({
  dialogTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
    color: theme.colors.primary,
    letterSpacing: 0.3,
  },
  dialogDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 22,
    lineHeight: 20,
  },
});


export default PurchaseEService;