import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, Image, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fetchBrandById } from '../services/api';
import { COLORS } from '../constant/Theame';
import { formatFollowers } from '../utils/helper';

export default function BrandDetailScreen({ route, navigation }) {
  const { brandId } = route.params;
  const [brand, setBrand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBrandById(brandId);
      setBrand(data);
    } catch (err) {
      setError(err.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [brandId]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={[COLORS.primaryStart, COLORS.primaryEnd]} style={{ padding: 18 }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 12 }}>
          <Text style={{ color: 'white' }}>← Back</Text>
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator color="white" />
        ) : error ? (
          <Text style={{ color: 'white' }}>{error}</Text>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <Image source={{ uri: brand.logoUrl }} style={{ width: 96, height: 96, borderRadius: 14, marginBottom: 12 }} />
            <Text style={{ color: 'white', fontWeight: '700', fontSize: 22 }}>{brand.name}</Text>
            <Text style={{ color: 'white', marginTop: 6 }}>{brand.tagLine}</Text>
          </View>
        )}
      </LinearGradient>

      <View style={{ flex: 1, padding: 18 }}>
        {brand && (
          <>
            <Text style={{ fontSize: 16, fontWeight: '700', marginBottom: 8 }}>About</Text>
            <Text style={{ color: '#334155' }}>{brand.description}</Text>

            <View style={{ flexDirection: 'row', marginTop: 20, alignItems: 'center', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ color: '#64748b' }}>Followers</Text>
                <Text style={{ fontWeight: '700', fontSize: 18 }}>{formatFollowers(brand.followers || 0)}</Text>
              </View>

              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity style={{
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  backgroundColor: '#0ea5e9',
                  borderRadius: 10,
                  marginRight: 10
                }} onPress={() => { /* follow action not implemented */ }}>
                  <Text style={{ color: 'white', fontWeight: '700' }}>Follow</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{
                  paddingHorizontal: 16,
                  paddingVertical: 10,
                  backgroundColor: '#e2e8f0',
                  borderRadius: 10
                }} onPress={() => brand.website && Linking.openURL(brand.website)}>
                  <Text style={{ fontWeight: '700' }}>Visit</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
