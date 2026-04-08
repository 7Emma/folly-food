import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../cart-context';

interface Props {
  goBack: () => void;
}

export function CartScreen({ goBack }: Props) {
  const { items, totalPrice, updateQuantity, removeItem, clearCart } = useCart();

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Pressable onPress={goBack} hitSlop={8}>
          <Text style={styles.link}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Cart</Text>
        <Pressable onPress={clearCart} hitSlop={8}>
          <Text style={styles.link}>Clear</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120, gap: 12 }}>
        {items.length === 0 ? (
          <Text style={styles.empty}>Your cart is empty.</Text>
        ) : (
          items.map((ci) => (
            <View key={ci.item.id} style={styles.card}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.itemTitle}>{ci.item.name}</Text>
                <Text style={styles.itemSubtitle}>{ci.restaurantName}</Text>
                <Text style={styles.itemPrice}>${ci.item.price.toFixed(2)}</Text>
              </View>
              <View style={styles.qtyRow}>
                <Pressable
                  onPress={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                  style={styles.qtyBtn}
                  hitSlop={10}
                >
                  <Text style={styles.qtyText}>-</Text>
                </Pressable>
                <Text style={styles.qtyValue}>{ci.quantity}</Text>
                <Pressable
                  onPress={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                  style={styles.qtyBtn}
                  hitSlop={10}
                >
                  <Text style={styles.qtyText}>+</Text>
                </Pressable>
              </View>
              <Pressable onPress={() => removeItem(ci.item.id)} hitSlop={8}>
                <Text style={[styles.link, { color: '#ef4444' }]}>Remove</Text>
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${totalPrice.toFixed(2)}</Text>
        <Pressable style={styles.checkout} disabled={items.length === 0}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: '800', color: '#0D1B2A' },
  link: { color: '#7c3aed', fontWeight: '700', fontSize: 13 },
  empty: { color: '#6b7280', marginTop: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F8F9FB',
    borderRadius: 14,
    padding: 12,
  },
  itemTitle: { fontSize: 14, fontWeight: '700', color: '#0D1B2A' },
  itemSubtitle: { fontSize: 12, color: '#6b7280' },
  itemPrice: { fontSize: 13, fontWeight: '700', color: '#7c3aed' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { fontSize: 18, fontWeight: '700', color: '#0D1B2A' },
  qtyValue: { fontSize: 15, fontWeight: '700' },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  total: { fontSize: 16, fontWeight: '800', color: '#0D1B2A' },
  checkout: {
    backgroundColor: '#7c3aed',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  checkoutText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});
