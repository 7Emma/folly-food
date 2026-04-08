import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

interface Props {
  navigateHome: () => void;
}

export function OnboardingScreen({ navigateHome }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>U</Text>
        </View>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1771575521163-e48b98039f28?auto=format&fit=crop&w=900&q=80' }}
          style={styles.illustration}
        />
        <Text style={styles.title}>Deliver anything, anywhere</Text>
        <Text style={styles.subtitle}>
          Food, groceries, packages — get it all delivered to your door in minutes.
        </Text>
      </View>
      <Pressable onPress={navigateHome} style={({ pressed }) => [styles.cta, pressed && { opacity: 0.9 }]}>
        <Text style={styles.ctaText}>Get Started</Text>
      </Pressable>
      <Text style={styles.footnote}>By continuing, you agree to our Terms & Privacy Policy</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D1B2A',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  hero: {
    alignItems: 'center',
    gap: 16,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 28,
    backgroundColor: '#7F00FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7F00FF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  logoText: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '700',
  },
  illustration: {
    width: 260,
    height: 200,
    borderRadius: 24,
  },
  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#c7d2fe',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 320,
  },
  cta: {
    width: '100%',
    backgroundColor: '#7F00FF',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  footnote: {
    color: '#9ca3af',
    fontSize: 12,
    textAlign: 'center',
  },
});
