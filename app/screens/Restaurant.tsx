import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MenuItem, Restaurant } from '../data';

interface Props {
  restaurant: Restaurant;
  toItem: (item: MenuItem) => void;
  goBack: () => void;
}

export function RestaurantScreen({ restaurant, toItem, goBack }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Pressable onPress={goBack} style={styles.back}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Image source={{ uri: restaurant.image }} style={styles.hero} />
        <View style={styles.body}>
          <Text style={styles.title}>{restaurant.name}</Text>
          <Text style={styles.meta}>
            {restaurant.rating} ★ • {restaurant.cuisine} • {restaurant.deliveryTime} • {restaurant.deliveryFee}
          </Text>

          <Text style={styles.sectionTitle}>Menu</Text>
          <View style={{ gap: 12 }}>
            {restaurant.items.map((item) => (
              <Pressable key={item.id} onPress={() => toItem(item)} style={styles.itemCard}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <Text style={styles.itemDesc}>{item.description}</Text>
                  <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
                </View>
                <Image source={{ uri: item.image }} style={styles.itemImg} />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  back: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backText: { color: '#7c3aed', fontWeight: '700', fontSize: 14 },
  hero: { width: '100%', height: 220 },
  body: { padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '800', color: '#0D1B2A' },
  meta: { color: '#6b7280', fontSize: 13 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginTop: 8, marginBottom: 4 },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FB',
    borderRadius: 14,
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  itemTitle: { fontSize: 15, fontWeight: '700', color: '#0D1B2A' },
  itemDesc: { fontSize: 12, color: '#6b7280' },
  itemPrice: { fontSize: 13, fontWeight: '700', color: '#7c3aed' },
  itemImg: { width: 90, height: 80, borderRadius: 12 },
});
