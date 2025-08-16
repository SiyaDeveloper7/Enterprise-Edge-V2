import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Modal,
  Text,
  TouchableWithoutFeedback,
  Linking,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../../../configs/theme';
import { Paragraph } from 'react-native-paper';

type props = {
  icon: any;
  title: string;
  price: string | number;
  websiteUrl: string;
  description: string;
  benefits: Array<{ name: string }> | null | undefined;
  onPressCallBack(): void;
  onVisitWebsite(): void;
};

export const EServicesCard = ({
  icon,
  title,
  price,
  benefits,
  websiteUrl,
  description,
  onPressCallBack,
  onVisitWebsite
}: props): React.JSX.Element => {
  const [modalVisible, setModalVisible] = React.useState(false);

  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={onPressCallBack}
        activeOpacity={0.7}
      >
        {/* Info icon at top right */}
        <View style={styles.infoIconContainer}>
          <TouchableOpacity onPress={openModal}>
            <MaterialCommunityIcons
              name="information-outline"
              size={18}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Main content */}
        <View style={styles.mainContent}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name={icon ? (icon as any) : 'lightbulb'}
              size={32}
              color={theme.colors.primary}
            />
          </View>
          <Paragraph style={styles.text}>{title}</Paragraph>
        </View>

        {/* Money icon at bottom right */}
        <View style={styles.moneyIconContainerRow}>
          <MaterialCommunityIcons
            name="cash"
            size={18}
            color={theme.colors.primary}
          />
          <Paragraph style={styles.priceText}>{price}</Paragraph>
        </View>
      </TouchableOpacity>

      {/* Modal for showing benefits */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <TouchableWithoutFeedback onPress={closeModal}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{title}</Text>
                <Text style={styles.modalDescription}>{description}</Text>
                <Text style={styles.modalSubtitle}>Benefits</Text>
                {benefits && benefits.length > 0 ? (
                  benefits.map((b, idx) => (
                    <View key={idx} style={styles.benefitRow}>
                      <MaterialCommunityIcons
                        name="check-circle"
                        size={14}
                        color={theme.colors.primary}
                        style={styles.benefitIcon}
                      />
                      <Text style={styles.benefitItem}>{b.name}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.benefitItem}>No benefits listed.</Text>
                )}

                <View style={styles.modalFooter}>
                  <TouchableOpacity
                    onPress={() => {
                      closeModal();
                      onVisitWebsite();
                    }}
                    style={styles.visitButton}
                  >
                    <Text style={styles.visitText}>Visit Website</Text>
                    <MaterialCommunityIcons
                      name="open-in-new"
                      size={13}
                      color="rgb(254, 0, 0)"
                      style={{ marginLeft: 6 }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 8,
    padding: 10,
    borderRadius: 16,
    backgroundColor: theme.colors.surface,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderWidth: 0,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    position: 'relative',
    minHeight: 100,
  },
  infoIconContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(33, 150, 243, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  text: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    color: theme.colors.onSurface,
    letterSpacing: 0.2,
  },
  moneyIconContainerRow: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 6,
    height: 24,
    zIndex: 1,
  },
  priceText: {
    marginLeft: 2,
    fontWeight: '600',
    fontSize: 13,
    color: theme.colors.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    maxWidth: '90%',
    minWidth: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
    color: theme.colors.primary,
    letterSpacing: 0.3,
  },
  modalDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 22,
    lineHeight: 20,
  },
  benefitsContainer: {
    backgroundColor: 'rgba(33, 150, 243, 0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  modalSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: theme.colors.primary,
    letterSpacing: 0.2,
  },
  benefitItem: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
    // lineHeight: 10,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  benefitIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  modalFooter: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  visitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: 'rgba(33, 150, 243, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  visitText: {
    color: theme.colors.primary,
    fontWeight: '600',
    fontSize: 13,
  },
});
