import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export default function FloatingCartBar() {
  const router = useRouter();
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) {
    return null;
  }

  const label = totalItems === 1 ? 'item' : 'items';

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={styles.bar}
        onPress={() => router.push('/cart')}
        accessibilityRole="button"
        accessibilityLabel={`View cart, ${totalItems} ${label}, total ₹${totalAmount.toFixed(2)}`}
      >
        <View>
          <Text style={styles.itemsText}>
            {totalItems} {label}
          </Text>
          <Text style={styles.amountText}>₹{totalAmount.toFixed(2)}</Text>
        </View>

        <Text style={styles.viewCartText}>View Cart ›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 12,
    zIndex: 10,
  },
  bar: {
    backgroundColor: '#0F766E',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
  },
  itemsText: {
    color: '#CCFBF1',
    fontSize: 12,
    fontWeight: '600',
  },
  amountText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  viewCartText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
