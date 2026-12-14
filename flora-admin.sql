-- Flora Store: صلاحيات لوحة التحكم

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;

create function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

grant execute on function public.is_admin() to anon, authenticated;

-- الأدمن بس يشوف الطلبات ويغير حالتها
grant select on public.orders, public.order_items to authenticated;
grant update (status) on public.orders to authenticated;
grant update (price, active) on public.products to authenticated;

create policy "admin read orders" on public.orders for select to authenticated using (public.is_admin());
create policy "admin update orders" on public.orders for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read items" on public.order_items for select to authenticated using (public.is_admin());
create policy "admin read products" on public.products for select to authenticated using (public.is_admin());
create policy "admin update products" on public.products for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- اكتبي إيميل الأدمن مكان admin@example.com
insert into public.admins (user_id)
select id from auth.users where email = 'admin@example.com';

-- المفروض يطلع 1
select count(*) as admins_count from public.admins;
