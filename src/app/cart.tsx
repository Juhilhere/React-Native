import { Stack, useRouter } from 'expo-router';
import {
  Alert,
  FlatList,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const router = useRouter();
  const {
    cartItems,
    totalItems,
    totalAmount,
    addToCart,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const itemLabel = totalItems === 1 ? 'item' : 'items';

  const handleClearCart = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('Remove all items from your cart?')) {
        clearCart();
      }
      return;
    }

    Alert.alert('Clear Cart', 'Remove all items from your cart?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: clearCart },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: 'My Cart' }} />

      {cartItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add campus essentials from any category to see them here.
          </Text>
          <Pressable
            style={styles.startButton}
            onPress={() => router.replace('/')}
            accessibilityRole="button"
            accessibilityLabel="Start shopping"
          >
            <Text style={styles.startButtonText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.product.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.heading}>Your Cart</Text>
              <Text style={styles.subheading}>
                {totalItems} {itemLabel} in your cart
              </Text>
            </View>
          }
          renderItem={({ item }) => {
            const lineTotal = item.product.price * item.count;

            return (
              <View style={styles.row}>
                <Image
                  source={{ uri: item.product.image }}
                  style={styles.image}
                  resizeMode="cover"
                />

                <View style={styles.details}>
                  <Text style={styles.name} numberOfLines={2}>
                    {item.product.name}
                  </Text>
                  <Text style={styles.quantity}>{item.product.quantity}</Text>
                  <Text style={styles.unitPrice}>
                    ₹{item.product.price} each
                  </Text>

                  <View style={styles.controlsRow}>
                    <View style={styles.stepper}>
                      <Pressable
                        style={styles.stepButton}
                        onPress={() => decrementQuantity(item.product.id)}
                        accessibilityRole="button"
                        accessibilityLabel={`Decrease ${item.product.name} quantity`}
                      >
                        <Text style={styles.stepText}>−</Text>
                      </Pressable>
                      <Text style={styles.countText}>{item.count}</Text>
                      <Pressable
                        style={styles.stepButton}
                        onPress={() => addToCart(item.product)}
                        accessibilityRole="button"
                        accessibilityLabel={`Increase ${item.product.name} quantity`}
                      >
                        <Text style={styles.stepText}>+</Text>
                      </Pressable>
                    </View>

                    <Pressable
                      onPress={() => removeFromCart(item.product.id)}
                      accessibilityRole="button"
                      accessibilityLabel={`Remove ${item.product.name}`}
                    >
                      <Text style={styles.removeText}>Remove</Text>
                    </Pressable>
                  </View>
                </View>

                <Text style={styles.lineTotal}>₹{lineTotal.toFixed(2)}</Text>
              </View>
            );
          }}
          ListFooterComponent={
            <View style={styles.footerCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Units</Text>
                <Text style={styles.summaryValue}>
                  {totalItems} {itemLabel}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Cart Total</Text>
                <Text style={styles.totalValue}>
                  ₹{totalAmount.toFixed(2)}
                </Text>
              </View>

              <Pressable
                style={styles.clearButton}
                onPress={handleClearCart}
                accessibilityRole="button"
                accessibilityLabel="Clear cart"
              >
                <Text style={styles.clearButtonText}>Clear Cart</Text>
              </Pressable>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  subheading: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    gap: 12,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
  },
  details: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  quantity: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  unitPrice: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 10,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderRadius: 8,
    minHeight: 30,
  },
  stepButton: {
    minWidth: 26,
    minHeight: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    minWidth: 18,
    textAlign: 'center',
  },
  removeText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '600',
  },
  lineTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  footerCard: {
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    gap: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F766E',
  },
  clearButton: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '700',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
  startButton: {
    marginTop: 20,
    backgroundColor: '#0F766E',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
