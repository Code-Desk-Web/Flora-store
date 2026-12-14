-- Flora Store: بيانات المنتجات الكاملة والمخزون وصور المنتجات. شغليه مرة واحدة

begin;

alter table public.products
  add column category text not null default 'lip-gloss' check (category in ('lip-gloss','blush')),
  add column name_ar text not null default '',
  add column shade text not null default '',
  add column shade_ar text not null default '',
  add column finish text not null default '',
  add column finish_ar text not null default '',
  add column volume text not null default '',
  add column description text not null default '',
  add column description_ar text not null default '',
  add column color text not null default '#f4a6c1',
  add column image_url text not null default '',
  add column position integer not null default 100,
  add column stock integer not null default 50 check (stock >= 0);

update public.products set category='lip-gloss', name_ar='جلوس بتلات الورد', shade='Sheer Baby Rose', shade_ar='وردي ناعم شفاف', finish='Glass Shine', finish_ar='لمعان زجاجي', volume='5.5 ml', description='Cushiony rosehip-infused lip gloss with a delicate baby-pink veil and mirror-like shine.', description_ar='ملمع شفاه غني بزيت ثمر الورد يمنح شفتيك لوناً وردياً رقيقاً ولمعاناً كالمرآة.', color='#F4A6C1', image_url='/images/lip-gloss-1.jpg', position=1 where id='rose-petal-gloss';
update public.products set category='lip-gloss', name_ar='جلوس ندى التوت', shade='Plum Berry Tint', shade_ar='توتي برقوقي', finish='Translucent Dew', finish_ar='ندى شفاف', volume='5.5 ml', description='Juicy crushed-berry pigment suspended in a non-sticky botanical oil glaze.', description_ar='صبغة توت مركزة في تركيبة زيتية نباتية خفيفة غير لزجة.', color='#9E2A5B', image_url='/images/lip-gloss-2.jpg', position=2 where id='berry-dew-gloss';
update public.products set category='lip-gloss', name_ar='جلوس رحيق الخوخ', shade='Warm Sunlit Peach', shade_ar='خوخي دافئ مشرق', finish='Luminous Shimmer', finish_ar='بريق مضيء', volume='5.5 ml', description='Sunlit nectar tint kissed with ultra-fine champagne pearl for effortless warmth.', description_ar='لمسة رحيق الخوخ الدافئة ممزوجة بلآلئ شامبانيا فائقة النعومة.', color='#F59E84', image_url='/images/lip-gloss-3.jpg', position=3 where id='peach-nectar-gloss';
update public.products set category='lip-gloss', name_ar='جلوس موف مخملي', shade='Dusty Rose Mauve', shade_ar='وردي موف هادئ', finish='Creamy Satin', finish_ar='ساتان كريمي', volume='5.5 ml', description='Rich mauve-rose lacquer that hugs lips in weightless, smoothing peptide moisture.', description_ar='طلاء شفاه موف-وردي غني يحتضن الشفاه بترطيب الببتيدات الخفيف.', color='#B86B84', image_url='/images/lip-gloss-4.jpg', position=4 where id='velvet-mauve-gloss';
update public.products set category='lip-gloss', name_ar='جلوس العسل الكريستالي', shade='Clear Golden Rose', shade_ar='ذهبي وردي شفاف', finish='Pure Glass Glaze', finish_ar='لمعان زجاجي صافي', volume='5.5 ml', description='Crystal-clear botanical nectar infused with jojoba and vitamin E for plush hydration.', description_ar='رحيق نباتي نقي غني بالجوجوبا وفيتامين E لترطيب ممتلئ وناعم.', color='#EBC2AE', image_url='/images/lip-gloss-5.jpg', position=5 where id='crystal-honey-gloss';
update public.products set category='lip-gloss', name_ar='جلوس كرز لامع', shade='Deep Crimson Pink', shade_ar='وردي كرزي عميق', finish='High-Impact Shine', finish_ar='لمعان مركز', volume='5.5 ml', description='Vibrant cherry-pink serum gloss that leaves a soft stained glow long after wear.', description_ar='سيروم جلوس وردي-كرزي يمنح الشفاه توريداً ناعماً يدوم طويلاً.', color='#C2185B', image_url='/images/lip-gloss-6.jpg', position=6 where id='cherry-glaze-gloss';
update public.products set category='blush', name_ar='بلاشر توريد الفاوانيا', shade='Soft Baby Peony', shade_ar='وردي فاوانيا ناعم', finish='Silky Soft-Matte', finish_ar='مات حريري ناعم', volume='6.0 g', description='Finely milled petal-pink powder that melts seamlessly into skin for a fresh morning flush.', description_ar='بودرة ناعمة بلون بتلات الوردي تندمج بسلاسة لإطلالة صباحية منتعشة.', color='#F4A9C4', image_url='/images/blush-1.jpg', position=7 where id='peony-flush-blush';
update public.products set category='blush', name_ar='بلاشر تفتح المرجان', shade='Radiant Rose Coral', shade_ar='وردي مرجاني مشرق', finish='Satin Radiance', finish_ar='إشراقة ساتان', volume='6.0 g', description='Warm sunlit coral-rose compact infused with camellia oil for a natural lit-from-within glow.', description_ar='بلاشر مرجاني-وردي دافئ غني بزيت الكاميليا لإشراقة طبيعية من الداخل.', color='#E8837C', image_url='/images/blush-2.jpg', position=8 where id='coral-bloom-blush';
update public.products set category='blush', name_ar='بلاشر قبلة التوت', shade='Deep Velvet Berry', shade_ar='توتي مخملي عميق', finish='Velvet Veil', finish_ar='حجاب مخملي', volume='6.0 g', description='Buildable deep rose-berry pressed blush designed for rich pigment payoff and effortless blending.', description_ar='بلاشر مضغوط بلون توتي غني قابل للبناء والدمج بسهولة فائقة.', color='#AD1457', image_url='/images/blush-3.jpg', position=9 where id='berry-kiss-blush';

grant insert, update on public.products to authenticated;
create policy "admin add products" on public.products for insert to authenticated with check (public.is_admin());

alter table public.orders add column stock_reserved boolean not null default false;

-- كل طلب جديد بيخصم من المخزون، ولو الكمية مش متاحة الطلب بيترفض
create function public.reserve_stock() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  update public.products set stock = stock - new.quantity where id = new.product_id and stock >= new.quantity;
  if not found then raise exception 'out of stock'; end if;
  update public.orders set stock_reserved = true where id = new.order_id;
  return new;
end;
$$;
create trigger reserve_stock after insert on public.order_items for each row execute function public.reserve_stock();

-- الإلغاء بيرجع الكمية، والرجوع من الإلغاء بيخصمها تاني
create function public.restock_on_cancel() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_sign integer;
begin
  if not old.stock_reserved or (old.status = 'cancelled') = (new.status = 'cancelled') then return new; end if;
  v_sign := case when new.status = 'cancelled' then 1 else -1 end;
  update public.products p set stock = p.stock + v_sign * i.quantity
  from public.order_items i where i.order_id = new.id and p.id = i.product_id;
  return new;
end;
$$;
create trigger restock_on_cancel after update of status on public.orders for each row execute function public.restock_on_cancel();

-- مكان صور المنتجات: الكل يشوفها، والأدمن بس يرفع
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('products', 'products', true, 2097152, array['image/jpeg']);
create policy "admin upload product images" on storage.objects for insert to authenticated
  with check (bucket_id = 'products' and public.is_admin());

commit;
