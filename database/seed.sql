insert into public.category (name, image) values
  ('Stationery', 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400'),
  ('Campus Snacks', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400'),
  ('Study Gear', 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400'),
  ('Bottles & Flasks', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'),
  ('Room Essentials', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400'),
  ('Tech Accessories', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400')
on conflict (name) do nothing;

insert into public.products (name, image, quantity, price, category_id) values
  ('Spiral Ruled Notebook', 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400', '200 pages', 85, (select id from public.category where name = 'Stationery')),
  ('Fine-Tip Gel Pen Pack', 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400', '5 pens', 60, (select id from public.category where name = 'Stationery')),
  ('Pastel Highlighter Set', 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', '4 markers', 110, (select id from public.category where name = 'Stationery')),
  ('Roasted Almonds & Trail Mix', 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400', '150 g', 95, (select id from public.category where name = 'Campus Snacks')),
  ('Oats & Honey Granola Bars', 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400', '4 bars', 120, (select id from public.category where name = 'Campus Snacks')),
  ('Cold Brew Coffee Can', 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400', '250 ml', 75, (select id from public.category where name = 'Campus Snacks')),
  ('Foldable Laptop Stand', 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400', '1 unit', 499, (select id from public.category where name = 'Study Gear')),
  ('Canvas Campus Backpack', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', '22 L', 899, (select id from public.category where name = 'Study Gear')),
  ('A4 Clipboard Folder', 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400', '1 unit', 140, (select id from public.category where name = 'Study Gear')),
  ('Insulated Steel Bottle', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', '750 ml', 399, (select id from public.category where name = 'Bottles & Flasks')),
  ('Travel Coffee Tumbler', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400', '450 ml', 349, (select id from public.category where name = 'Bottles & Flasks')),
  ('LED Clip Study Lamp', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', '1 unit', 449, (select id from public.category where name = 'Room Essentials')),
  ('Mesh Desk Organizer', 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400', '3-slot', 279, (select id from public.category where name = 'Room Essentials')),
  ('Braided USB-C Fast Cable', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400', '1.5 m', 249, (select id from public.category where name = 'Tech Accessories')),
  ('Compact Wireless Mouse', 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', '1 unit', 599, (select id from public.category where name = 'Tech Accessories'));
