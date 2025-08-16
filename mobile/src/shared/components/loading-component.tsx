import React from 'react'
import { View } from 'react-native'
import { ActivityIndicator } from 'react-native-paper'
import { lightTheme } from '../../configs/theme';

export const LoadingComponent = () => {
  return (
    <View
      style={{
        minHeight: '90%',
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom:25
      }}
    >
      <ActivityIndicator size='small' color={lightTheme.colors.primary} />
    </View>
  )
}
