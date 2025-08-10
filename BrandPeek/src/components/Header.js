import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constant/Theame';

export default function Header({ title }) {
  return (
    <LinearGradient
      colors={[COLORS.primaryStart, COLORS.primaryEnd]}
      style={{ paddingVertical: 22, paddingHorizontal: 20, borderBottomLeftRadius: 18, borderBottomRightRadius: 18 }}
    >
      <Text style={{ color: 'white', fontSize: 20, fontWeight: '700' }}>{title}</Text>
    </LinearGradient>
  );
}
