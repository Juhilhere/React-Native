# CampusStore

A mobile campus-essentials browsing app built with React Native, Expo Router, and TypeScript (Assignments 1–5).

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)
│   ├── Home (src/app/(tabs)/index.tsx) -> CategoryCard -> router.push('/category/[id]')
│   └── Explore (src/app/(tabs)/explore.tsx)
└── category/[id] (src/app/category/[id].tsx)
    ├── Valid category -> 2-column FlatList of ProductCard items
    ├── Valid empty category -> ListEmptyComponent
    └── Invalid category ID -> Category not found + Back to Home
```

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript Models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios

1. Type in the Home search bar and verify `"Searching for: ..."` and the clear (`✕`) button.
2. Tap any category card and verify the Stack title and matching products in a 2-column `FlatList`.
3. Tap `ADD` on a product and verify the product-specific `"Coming soon"` alert.
4. Visit `/category/999` and verify `"Category not found"` renders with a working Back button.
5. Switch between Home and Explore tabs and return to Home.

## Environment Setup

Copy `.env.example` to `.env` and add your Supabase project URL and publishable key:

```bash
cp .env.example .env
npm install
npx expo start
```

Never commit `.env` or service-role keys.

## Cart State & Derived Totals (Assignments 11–15)

- `CartContext` ([src/context/CartContext.tsx](src/context/CartContext.tsx)) wraps the root `Stack` in [src/app/_layout.tsx](src/app/_layout.tsx) so `HomeScreen`, `CategoryScreen`, `FloatingCartBar`, and `CartScreen` share one source of truth.
- Each `CartItem` stores `{ product: Product, count: number }`, keeping packaging description (`product.quantity`, e.g. `500 ml`) separate from selected cart units (`item.count`).
- `totalItems` and `totalAmount` are derived on render using `reduce` rather than duplicate `useState`.
- Actions (`addToCart`, `decrementQuantity`, `removeFromCart`, `clearCart`, `getProductCount`) use functional immutable updates and filter out zero-count items.
- Cart state is stored in memory only, so a cold app restart resets the cart.

## Database Schema & Security (Assignments 6–8)

- `public.category` (`id`, `name`, `image`, `created_at`) has a one-to-many relationship with `public.products` (`id`, `name`, `image`, `quantity`, `price`, `category_id`, `created_at`).
- `products.category_id` references `category.id` with `on delete restrict`, and `price >= 0` is enforced at the database level.
- Row Level Security (RLS) is enabled on both tables in [database/schema.sql](database/schema.sql).
- **Security Model ([database/permissions.sql](database/permissions.sql)):** Data API exposure controls whether a schema/table is reachable via REST; table grants restrict `anon` and `authenticated` roles to `SELECT` only (no `INSERT`/`UPDATE`/`DELETE`); RLS policies control which rows those roles can read. Only the public publishable key belongs in the mobile client—never a service-role key or database password.
