import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { orderHistory } from '../data';

export function ProfileScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 100, gap: 12 }}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.name}>Alex Doe</Text>
        <Text style={styles.muted}>Premium Member</Text>
      </View>

      <Text style={styles.subtitle}>Order History</Text>
      {orderHistory.map((order) => (
        <View key={order.id} style={styles.order}>
          <Text style={styles.orderTitle}>{order.restaurantName}</Text>
          <Text style={styles.muted}>
            {order.date} • {order.items} items
          </Text>
          <Text style={styles.total}>${order.total.toFixed(2)}</Text>
          <Text style={styles.status}>{order.status}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: '800', color: '#0D1B2A', marginBottom: 12 },
  card: {
    backgroundColor: '#F8F9FB',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 12,
  },
  name: { fontSize: 18, fontWeight: '700', color: '#0D1B2A' },
  muted: { color: '#6b7280', fontSize: 12 },
  subtitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  order: {
    backgroundColor: '#F8F9FB',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 4,
  },
  orderTitle: { fontSize: 15, fontWeight: '700', color: '#0D1B2A' },
  total: { fontSize: 14, fontWeight: '700', color: '#7c3aed' },
  status: { fontSize: 12, fontWeight: '700', color: '#10b981' },
});
