import React from 'react'
import { customCard, shadowStyle } from '../../../shared/styles/styles'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { theme } from '../../../configs/theme'
import { Paragraph } from 'react-native-paper'
import { GetPartnerDto } from '../../../app/core/openapi'
import { Image } from 'react-native';

type props = {
  icon: any,
  title: string,
  partner?: GetPartnerDto;
  onPressCallBack(): void
};

export const PartnerCard = ({ icon, title, partner, onPressCallBack }: props): React.JSX.Element => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPressCallBack}
      activeOpacity={0.7}
    >
      {partner?.imageUrl ? (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: partner?.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>
      ) : (
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name={icon ? icon as any : 'lightbulb'}
            size={32}
            color={theme.colors.primary}
          />
        </View>
      )}
      <Paragraph style={styles.text}>{title}</Paragraph>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    ...customCard('column'),
    ...shadowStyle,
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
  },
  imageContainer: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 5,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(33, 150, 243, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'center',
  },
  text: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    color: theme.colors.onSurface,
    letterSpacing: 0.2,
  },
}); 