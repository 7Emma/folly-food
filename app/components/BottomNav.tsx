import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TabName = 'Home' | 'Cart' | 'Tracking' | 'Profile';

interface Props {
  current: string;
  setRoute: (name: TabName) => void;
  goToCart: () => void;
}

export function BottomNav({ current, setRoute, goToCart }: Props) {
  const tabs: { label: string; name: TabName; badge?: boolean }[] = [
    { label: 'Home', name: 'Home' },
    { label: 'Track', name: 'Tracking' },
    { label: 'Profile', name: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        {tabs.map((tab) => {
          const active = current === tab.name;
          return (
            <Pressable
              key={tab.name}
              onPress={() => setRoute(tab.name)}
              style={({ pressed }) => [
                styles.tab,
                active && styles.tabActive,
                pressed && styles.tabPressed,
              ]}
            >
              <Text style={[styles.label, active && styles.labelActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
        <Pressable
          onPress={goToCart}
          style={({ pressed }) => [styles.cart, pressed && styles.tabPressed]}
        >
          <Text style={styles.cartText}>Cart</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tabActive: {
    backgroundColor: '#f3e8ff',
  },
  tabPressed: {
    opacity: 0.8,
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
  },
  labelActive: {
    color: '#7c3aed',
    fontWeight: '600',
  },
  cart: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#7c3aed',
    borderRadius: 14,
  },
  cartText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
});
