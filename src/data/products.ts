export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: '1',
    name: 'Spiral Ruled Notebook',
    price: 85,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Fine-Tip Gel Pen Pack',
    price: 60,
    quantity: '5 pens',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Pastel Highlighter Set',
    price: 110,
    quantity: '4 markers',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400',
  },
  {
    id: 'p4',
    categoryId: '2',
    name: 'Roasted Almonds & Trail Mix',
    price: 95,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Oats & Honey Granola Bars',
    price: 120,
    quantity: '4 bars',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Cold Brew Coffee Can',
    price: 75,
    quantity: '250 ml',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400',
  },
  {
    id: 'p7',
    categoryId: '3',
    name: 'Foldable Laptop Stand',
    price: 499,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Canvas Campus Backpack',
    price: 899,
    quantity: '22 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'A4 Clipboard Folder',
    price: 140,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400',
  },
  {
    id: 'p10',
    categoryId: '4',
    name: 'Insulated Steel Bottle',
    price: 399,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
  },
  {
    id: 'p11',
    categoryId: '4',
    name: 'Travel Coffee Tumbler',
    price: 349,
    quantity: '450 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
  },
  {
    id: 'p12',
    categoryId: '5',
    name: 'LED Clip Study Lamp',
    price: 449,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: 'p13',
    categoryId: '5',
    name: 'Mesh Desk Organizer',
    price: 279,
    quantity: '3-slot',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400',
  },
  {
    id: 'p14',
    categoryId: '6',
    name: 'Braided USB-C Fast Cable',
    price: 249,
    quantity: '1.5 m',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400',
  },
  {
    id: 'p15',
    categoryId: '6',
    name: 'Compact Wireless Mouse',
    price: 599,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
];
