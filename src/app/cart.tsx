import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { totalItems, totalAmount } = useCart();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'My Cart' }} />
      <Text style={styles.title}>My Cart</Text>
      <Text style={styles.subtitle}>
        {totalItems} items · ₹{totalAmount.toFixed(2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
  },
});
