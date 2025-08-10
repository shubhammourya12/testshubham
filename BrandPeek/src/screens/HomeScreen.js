import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, ScrollView, ActivityIndicator, Text, RefreshControl } from 'react-native';
import Header from '../components/Header';
import BrandCard from '../components/BrandCard';
import { LinearGradient } from 'expo-linear-gradient';
import { fetchBrands } from '../services/api';
import { COLORS } from '../constant/Theame';

export default function HomeScreen({ navigation }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBrands();
      setBrands(data.slice(0, 10)); // limit to 5-10
    } catch (err) {
      setError(err.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <Header title="Top Brands Today" />
      <LinearGradient colors={[COLORS.secondaryStart, COLORS.secondaryEnd]} style={{ flex: 1, padding: 16 }}>
        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" />
            <Text style={{ marginTop: 12 }}>Loading brands...</Text>
          </View>
        ) : error ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: 'red' }}>{error}</Text>
          </View>
        ) : (
          <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
            {brands.map((b) => (
              <BrandCard
                key={b.id}
                brand={b}
                onPress={() => navigation.navigate('BrandDetail', { brandId: b.id })}
              />
            ))}
          </ScrollView>
        )}
      </LinearGradient>
    </SafeAreaView>
  );
}
