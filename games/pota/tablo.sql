-- POTA günlük sıralama · Supabase SQL Editor'da bir kez çalıştırılır.
-- Tablo herkese okunur; yazma yalnızca pota_skor_gonder fonksiyonuyla olur.
create table public.pota_gunluk (
  gun date not null,
  oyuncu uuid not null,
  ad text not null check (char_length(ad) between 1 and 16),
  skor integer not null check (skor between 0 and 5000000),
  zaman timestamptz not null default now(),
  primary key (gun, oyuncu)
);
create index on public.pota_gunluk (gun, skor desc);
alter table public.pota_gunluk enable row level security;
create policy "herkes okur" on public.pota_gunluk for select to anon using (true);
grant select on public.pota_gunluk to anon;

create or replace function public.pota_skor_gonder(p_gun date, p_oyuncu uuid, p_ad text, p_skor integer)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_gun not between (now() at time zone 'utc')::date - 1 and (now() at time zone 'utc')::date then
    raise exception 'gecersiz gun';
  end if;
  insert into pota_gunluk(gun, oyuncu, ad, skor)
  values (p_gun, p_oyuncu, coalesce(nullif(left(trim(p_ad),16),''),'Anonim'), p_skor)
  on conflict (gun, oyuncu) do update
    set skor = excluded.skor, ad = excluded.ad, zaman = now()
    where excluded.skor > pota_gunluk.skor;
end $$;
revoke all on function public.pota_skor_gonder(date, uuid, text, integer) from public;
grant execute on function public.pota_skor_gonder(date, uuid, text, integer) to anon;
