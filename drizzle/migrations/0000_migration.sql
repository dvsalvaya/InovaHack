create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  display_name text not null default '' check (char_length(display_name) <= 80),
  avatar_url text,
  profession text check (char_length(profession) <= 80),
  neighborhood text check (char_length(neighborhood) <= 80),
  city text check (char_length(city) <= 80),
  bio text check (char_length(bio) <= 1000),
  whatsapp text check (char_length(whatsapp) <= 20),
  payment_methods text[] not null default '{}' check (payment_methods <@ array['dinheiro','debito','pix','arariboia']::text[]),
  is_provider boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
create policy "profiles public read" on public.profiles for select to anon, authenticated using (true);
create policy "profiles own insert" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "profiles own update" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.profiles(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text not null default '' check (char_length(comment) <= 1000),
  created_at timestamptz not null default now(),
  unique (provider_id, author_id),
  check (provider_id <> author_id)
);
create index reviews_provider_created on public.reviews (provider_id, created_at desc);
create index reviews_author on public.reviews (author_id);
alter table public.reviews enable row level security;
grant select on public.reviews to anon, authenticated;
grant insert, update, delete on public.reviews to authenticated;
create policy "reviews public read" on public.reviews for select to anon, authenticated using (true);
create policy "reviews own insert" on public.reviews for insert to authenticated with check (author_id = (select auth.uid()));
create policy "reviews own update" on public.reviews for update to authenticated using (author_id = (select auth.uid())) with check (author_id = (select auth.uid()));
create policy "reviews own delete" on public.reviews for delete to authenticated using (author_id = (select auth.uid()));

create view public.provider_cards with (security_invoker = true) as
select p.id, p.display_name, p.avatar_url, p.profession, p.neighborhood, p.city, p.bio, p.payment_methods, p.created_at,
  coalesce(round(avg(r.rating)::numeric, 1), 0)::float as avg_rating, count(r.id)::int as review_count
from public.profiles p left join public.reviews r on r.provider_id = p.id
where p.is_provider group by p.id;
grant select on public.provider_cards to anon, authenticated;

create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email,'@',1), ''), 80), new.raw_user_meta_data->>'avatar_url');
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create function public.handle_deleted_user() returns trigger language plpgsql security definer set search_path = public as $$
begin delete from public.profiles where id = old.id; return old; end $$;
revoke execute on function public.handle_deleted_user() from public, anon, authenticated;
create trigger on_auth_user_deleted after delete on auth.users for each row execute function public.handle_deleted_user();

insert into public.profiles (id, display_name, profession, neighborhood, city, bio, whatsapp, payment_methods, is_provider) values
('00000000-0000-0000-0000-000000000001','Jéssica Nails','Manicure e nail designer','Rocinha','Rio de Janeiro','Unhas em gel, fibra e esmaltação. Atendo em casa ou vou até você.','21999990001','{pix,dinheiro}',true),
('00000000-0000-0000-0000-000000000002','Tranças da Dandara','Trancista','Complexo do Alemão','Rio de Janeiro','Box braids, nagô e twist. 10 anos de experiência.','21999990002','{pix,dinheiro,debito}',true),
('00000000-0000-0000-0000-000000000003','Bia Sobrancelhas','Designer de sobrancelha','Morro do Estado','Niterói','Design com henna e brow lamination.','21999990003','{arariboia,pix}',true),
('00000000-0000-0000-0000-000000000004','Salão da Tia Neide','Cabeleireira','Maré','Rio de Janeiro','Corte, escova, progressiva e coloração.','21999990004','{dinheiro,debito,pix}',true),
('00000000-0000-0000-0000-000000000005','Carla Moradora','','Rocinha','Rio de Janeiro','',null,'{}',false),
('00000000-0000-0000-0000-000000000006','Fernanda Moradora','','Maré','Rio de Janeiro','',null,'{}',false);
insert into public.reviews (provider_id, author_id, rating, comment) values
('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005',5,'Unha perfeita, durou 3 semanas! Super pontual.'),
('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000006',4,'Muito caprichosa, recomendo.'),
('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000006',5,'Trança linda e não machucou.'),
('00000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000005',5,'Melhor sobrancelha do bairro.'),
('00000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000005',4,'Atendimento ótimo, preço justo.');