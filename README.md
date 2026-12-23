# CampusStore

A mobile campus-essentials browsing, cart, and authentication app built with React Native, Expo Router, TypeScript, and Supabase (Assignments 1–20).

## Navigation & State Architecture

```text
CartProvider (src/app/_layout.tsx) + AppState token refresh
└── Root Stack
    ├── (tabs)
    │   ├── Home (src/app/(tabs)/index.tsx) -> Supabase category fetch + FloatingCartBar
    │   └── Explore (src/app/(tabs)/explore.tsx)
    ├── category/[id] (src/app/category/[id].tsx) -> Supabase category + products + FloatingCartBar
    ├── cart (src/app/cart.tsx) -> FlatList cart rows, +/- / remove / clear
    ├── signup (src/app/signup.tsx) -> Sign Up / Sign In via Supabase Auth
    └── profile (src/app/profile.tsx) -> Protected session/user check + local Sign Out
```

## Folder Tree

```text
database/
  schema.sql
  seed.sql
  queries.sql
  permissions.sql
utils/
  supabase.ts
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
    cart.tsx
    signup.tsx
    profile.tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
    FloatingCartBar.tsx
  context/
    CartContext.tsx
  types/
    category.ts
    product.ts
    cart.ts
```

## Database Schema & Security

- `public.category` (`id`, `name`, `image`, `created_at`) has a one-to-many relationship with `public.products` (`id`, `name`, `image`, `quantity`, `price`, `category_id`, `created_at`).
- `products.category_id` references `category.id` (`on delete restrict`), and `price >= 0` is enforced at the database level.
- RLS is enabled on both tables; `anon` and `authenticated` roles have `SELECT` only (no `INSERT`/`UPDATE`/`DELETE`).
- Only `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` (publishable key) are used in the client.

## Session vs. Cart Persistence & Limitations

- **Cart State:** Stored in React Context memory only (`totalItems` and `totalAmount` derived via `reduce`). A cold restart resets the basket. Signing out also calls `clearCart()` so another user cannot see the previous basket.
- **Auth Session:** Configured with `AsyncStorage` on native (`persistSession: true`, `autoRefreshToken: true`). This classroom setup is for development/learning and is not a complete production security hardening solution.
- **Scope:** Browsing, shared cart, and authentication only—no checkout, orders, or payments.

## Environment Setup

```bash
cp .env.example .env
# Fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY
npm install
npx expo start
```

Run `database/schema.sql`, `database/seed.sql`, and `database/permissions.sql` in your Supabase SQL Editor.

## Test Matrix

| Scenario | Expected Outcome |
| --- | --- |
| Missing `.env` config | Home, Category, Signup, and Profile show a readable config error without crashing |
| Guest browsing | Home and Category load live Supabase data; `ADD` and `+`/`−` update `FloatingCartBar` and `/cart` |
| Invalid category ID | Displays `Category not found` with a Back button |
| Odd product count | Layout-only empty cell keeps cards equal width; header count shows real product count |
| Guest opens Profile | Redirects to `/signup` without flashing private data |
| Sign up / Sign in | Creates/authenticates user; handles missing session (email confirmation) vs active session |
| Sign out | Calls `signOut({ scope: 'local' })`, clears user + cart, redirects to `/signup` |
