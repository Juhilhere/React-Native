import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  const count = getProductCount(product.id);

  return (
    <View style={styles.card}>
      <View style={styles.imageBox}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={product.name}
        />
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>₹{product.price}</Text>

        {count === 0 ? (
          <Pressable
            style={styles.addButton}
            onPress={() => addToCart(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        ) : (
          <View style={styles.stepper}>
            <Pressable
              style={styles.stepButton}
              onPress={() => decrementQuantity(product.id)}
              accessibilityRole="button"
              accessibilityLabel={`Decrease ${product.name} quantity`}
            >
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.countText}>{count}</Text>
            <Pressable
              style={styles.stepButton}
              onPress={() => addToCart(product)}
              accessibilityRole="button"
              accessibilityLabel={`Increase ${product.name} quantity`}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  imageBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    minHeight: 36,
  },
  quantity: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 10,
  },
  bottomRow: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  addButton: {
    borderWidth: 1,
    borderColor: '#0F766E',
    backgroundColor: '#ECFDF5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F766E',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F766E',
    borderRadius: 8,
    minHeight: 32,
  },
  stepButton: {
    minWidth: 26,
    minHeight: 32,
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
});
