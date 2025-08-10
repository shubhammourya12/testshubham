import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SIZES } from '../constant/Theame';
import { LinearGradient } from 'expo-linear-gradient';

export default function BrandCard({ brand, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{
      flexDirection: 'row',
      alignItems: 'center',
      padding: SIZES.padding,
      marginVertical: 8,
      backgroundColor: '#ffffff',
      borderRadius: 12,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 8,
      elevation: 2
    }}>
      <LinearGradient
        colors={['rgba(0,0,0,0.06)', 'rgba(0,0,0,0.02)']}
        style={{ width: 64, height: 64, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}
      >
        <Image
          source={{ uri: brand.logoUrl }}
          style={{ width: 56, height: 56, borderRadius: 8 }}
          resizeMode="cover"
        />
      </LinearGradient>

      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: '#0f172a' }}>{brand.name}</Text>
        <Text numberOfLines={2} style={{ color: '#475569', marginTop: 4 }}>{brand.tagLine}</Text>
      </View>
    </TouchableOpacity>
  );
}
