import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MenuItem, Restaurant } from '../data';
import { useCart } from '../cart-context';

interface Props {
  restaurant: Restaurant;
  item: MenuItem;
  goBack: () => void;
  toCart: () => void;
}

export function ProductScreen({ restaurant, item, goBack, toCart }: Props) {
  const { addItem } = useCart();

  const addToCart = () => {
    addItem(item, restaurant.name);
    toCart();
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 120 }}>
      <Pressable onPress={goBack} style={styles.back}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <Image source={{ uri: item.image }} style={styles.hero} />
      <View style={styles.body}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>{restaurant.name}</Text>
        <Text style={styles.desc}>{item.description}</Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      </View>
      <Pressable onPress={addToCart} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.9 }]}>
        <Text style={styles.ctaText}>Add to cart</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff' },
  back: { paddingHorizontal: 16, paddingVertical: 14 },
  backText: { color: '#7c3aed', fontWeight: '700', fontSize: 14 },
  hero: { width: '100%', height: 260 },
  body: { padding: 16, gap: 10 },
  title: { fontSize: 22, fontWeight: '800', color: '#0D1B2A' },
  subtitle: { fontSize: 14, color: '#6b7280' },
  desc: { fontSize: 14, color: '#4b5563', lineHeight: 20 },
  price: { fontSize: 20, fontWeight: '800', color: '#7c3aed', marginTop: 4 },
  cta: {
    marginHorizontal: 16,
    marginVertical: 20,
    backgroundColor: '#7c3aed',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
