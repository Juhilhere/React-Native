-- 1. List all categories and all products
select * from public.category order by id;
select * from public.products order by id;

-- 2. List products belonging to one selected category
select p.*
from public.products p
join public.category c on c.id = p.category_id
where c.name = 'Stationery';

-- 3. Find products by case-insensitive partial name
select id, name, quantity, price
from public.products
where name ilike '%bottle%';

-- 4. List products priced below 100 and sort by ascending price
select id, name, quantity, price
from public.products
where price < 100
order by price asc;

-- 5. Join products to category names
select p.id, p.name as product_name, c.name as category_name, p.quantity, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- 6. Count products per category (including empty categories)
select c.id, c.name as category_name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.id;

-- 7. Targeted image URL update and verification
update public.products
set image = 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500'
where name = 'Spiral Ruled Notebook';

select id, name, image
from public.products
where name = 'Spiral Ruled Notebook';
