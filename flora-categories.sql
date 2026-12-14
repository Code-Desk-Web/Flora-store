-- Flora Store: أقسام المنتجات. شغليه مرة واحدة

begin;

create table public.categories (
  id text primary key,
  name text not null unique check (length(trim(name)) between 2 and 40),
  name_ar text not null check (length(trim(name_ar)) between 2 and 40),
  position integer not null default 100
);

insert into public.categories values
  ('lip-gloss', 'Lip Gloss', 'ليب جلوس', 1),
  ('blush', 'Blush', 'بلاشر', 2);

alter table public.products drop constraint if exists products_category_check;
alter table public.products add constraint products_category_fk foreign key (category) references public.categories(id);

alter table public.categories enable row level security;
create policy "read categories" on public.categories for select using (true);
create policy "admin add categories" on public.categories for insert to authenticated with check (public.is_admin());
grant select on public.categories to anon, authenticated;
grant insert on public.categories to authenticated;

commit;
