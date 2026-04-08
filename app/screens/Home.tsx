import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Restaurant, restaurants } from '../data';

interface Props {
  toRestaurant: (restaurant: Restaurant) => void;
}

export function HomeScreen({ toRestaurant }: Props) {
  const featured = restaurants.filter((r) => r.featured);

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 100 }}>
      <View style={styles.header}>
        <View>
          <Text style={styles.muted}>Deliver to</Text>
          <Text style={styles.address}>123 Main Street</Text>
        </View>
        <View style={styles.bell} />
      </View>

      <View style={styles.searchBox}>
        <TextInput placeholder="Search restaurants, food..." placeholderTextColor="#9CA3AF" style={styles.searchInput} />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.link}>See all</Text>
        </View>
        <View style={styles.categories}>
          {['Food', 'Groceries', 'Pharmacy', 'Packages'].map((label) => (
            <View key={label} style={styles.categoryCard}>
              <Text style={styles.categoryIcon}>🍽️</Text>
              <Text style={styles.categoryLabel}>{label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.banner}>
          <Text style={styles.badge}>LIMITED OFFER</Text>
          <Text style={styles.bannerTitle}>30% Off</Text>
          <Text style={styles.bannerSubtitle}>On your first 3 orders</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <Text style={styles.link}>See all</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: 2 }}>
          {featured.map((r) => (
            <Pressable key={r.id} onPress={() => toRestaurant(r)} style={styles.cardWide}>
              <Image source={{ uri: r.image }} style={styles.cardImageWide} />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{r.name}</Text>
                <Text style={styles.cardSubtitle}>{r.cuisine}</Text>
                <Text style={styles.cardMeta}>
                  {r.deliveryTime} • {r.deliveryFee}
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>Nearby</Text>
        <View style={{ gap: 12 }}>
          {restaurants.map((r) => (
            <Pressable key={r.id} onPress={() => toRestaurant(r)} style={styles.cardRow}>
              <Image source={{ uri: r.image }} style={styles.cardThumb} />
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{r.name}</Text>
                <Text style={styles.cardSubtitle}>{r.cuisine}</Text>
                <Text style={styles.cardMeta}>
                  {r.rating} ★ • {r.deliveryTime} • {r.deliveryFee}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  muted: { color: '#6b7280', fontSize: 12 },
  address: { color: '#0D1B2A', fontSize: 16, fontWeight: '700' },
  bell: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#111827',
    opacity: 0.08,
  },
  searchBox: {
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchInput: {
    fontSize: 14,
    color: '#111827',
  },
  section: { marginTop: 20 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0D1B2A' },
  link: { color: '#7F00FF', fontSize: 13, fontWeight: '600' },
  categories: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  categoryCard: {
    width: '23%',
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  categoryIcon: { fontSize: 20 },
  categoryLabel: { fontSize: 11, fontWeight: '600', color: '#0D1B2A', marginTop: 6 },
  banner: {
    backgroundColor: '#7F00FF',
    borderRadius: 18,
    padding: 18,
  },
  badge: { color: '#e0e7ff', fontSize: 11, letterSpacing: 1 },
  bannerTitle: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 4 },
  bannerSubtitle: { color: '#ede9fe', marginTop: 4, fontSize: 13 },
  cardWide: {
    width: 220,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardImageWide: { width: '100%', height: 120 },
  cardContent: { padding: 12, gap: 4 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#0D1B2A' },
  cardSubtitle: { fontSize: 12, color: '#6b7280' },
  cardMeta: { fontSize: 11, color: '#6b7280', marginTop: 2 },
  cardRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 10,
    gap: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardThumb: { width: 70, height: 70, borderRadius: 12 },
});
