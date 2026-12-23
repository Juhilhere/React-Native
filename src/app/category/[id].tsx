import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import FloatingCartBar from '@/components/FloatingCartBar';
import ProductCard from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { totalItems } = useCart();

  const [category, setCategory] = useState<Category | undefined>();
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');
      setCategory(undefined);
      setCategoryProducts([]);

      if (!supabase) {
        setError('Supabase is not configured. Check your .env file.');
        setLoading(false);
        return;
      }

      const [categoryResult, productResult] = await Promise.all([
        supabase
          .from('category')
          .select('id,name,image')
          .eq('id', id)
          .maybeSingle(),
        supabase
          .from('products')
          .select('id,name,image,category_id,quantity,price')
          .eq('category_id', id)
          .order('id'),
      ]);

      if (!active) return;

      if (categoryResult.error) {
        setError(categoryResult.error.message);
      } else if (productResult.error) {
        setError(productResult.error.message);
      } else {
        const row = categoryResult.data;
        setCategory(row ? { ...row, id: String(row.id) } : undefined);
        setCategoryProducts(
          (productResult.data ?? []).map((item) => ({
            ...item,
            id: String(item.id),
            category_id: String(item.category_id),
            price: Number(item.price),
          }))
        );
      }

      setLoading(false);
    }

    void load();

    return () => {
      active = false;
    };
  }, [id]);

  // Pad odd counts with a layout-only empty cell
  const gridItems: { key: string; product: Product | null }[] =
    categoryProducts.map((product) => ({
      key: `product-${product.id}`,
      product,
    }));

  if (gridItems.length > 0 && gridItems.length % 2 !== 0) {
    gridItems.push({ key: 'empty-cell', product: null });
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="small" color="#0F766E" />
          <Text style={styles.stateText}>Loading products...</Text>
        </View>
      ) : error ? (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : category ? (
        <FlatList
          data={gridItems}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={[
            styles.listContent,
            totalItems > 0 && styles.listContentWithBar,
          ]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length} products available
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              {item.product && <ProductCard product={item.product} />}
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.emptyText}>
                This category currently has no products listed.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.centered}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.subtitle}>
            No category found for ID: {id ?? 'unknown'}
          </Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      )}

      <FloatingCartBar />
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
    flexGrow: 1,
  },
  listContentWithBar: {
    paddingBottom: 96,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  count: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  productWrapper: {
    flex: 1,
    minWidth: 0,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 24,
    alignItems: 'center',
    marginTop: 20,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 6,
    textAlign: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 8,
  },
  stateText: {
    fontSize: 14,
    color: '#64748B',
  },
  errorText: {
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  backButton: {
    marginTop: 14,
    backgroundColor: '#0F766E',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});
