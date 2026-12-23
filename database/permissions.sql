-- Ensure RLS is enabled on catalogue tables
alter table public.category enable row level security;
alter table public.products enable row level security;

-- Restrict client roles to read-only access
revoke insert, update, delete on table public.category from anon, authenticated;
revoke insert, update, delete on table public.products from anon, authenticated;

grant select on table public.category to anon, authenticated;
grant select on table public.products to anon, authenticated;

-- Public read policies
create policy "Public read access for category"
  on public.category
  for select
  to anon, authenticated
  using (true);

create policy "Public read access for products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Verify grants and policies
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('category', 'products')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public'
  and tablename in ('category', 'products');
