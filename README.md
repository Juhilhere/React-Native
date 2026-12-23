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

## Getting Started

```bash
npm install
npx expo start
```
