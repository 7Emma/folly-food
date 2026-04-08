import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function TrackingScreen() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Live Tracking</Text>
      <Text style={styles.subtitle}>Your courier is on the way!</Text>
      <View style={styles.card}>
        <Text style={styles.status}>ETA 18-24 min</Text>
        <Text style={styles.muted}>We’ll notify you when the order arrives.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F8F9FB', padding: 20, gap: 12 },
  title: { fontSize: 22, fontWeight: '800', color: '#0D1B2A' },
  subtitle: { color: '#6b7280' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 6,
  },
  status: { fontSize: 16, fontWeight: '700', color: '#7c3aed' },
  muted: { color: '#6b7280' },
});
