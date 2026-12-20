-- ═══════════════════════════════════════════════════════════════════════
-- POTA günlük sıralama · v2 (hileye karşı korumalı)
-- Supabase → SQL Editor → bu dosyanın TAMAMINI yapıştır → Run.
-- Birden çok kez çalıştırmak güvenlidir; eski kurulumu yerinde yükseltir.
--
-- Önce: Authentication → Sign In / Providers → "Allow anonymous sign-ins" AÇIK.
--
-- Kısaca ne değişti ve neden:
--  1) Kimlik artık tarayıcının uydurduğu rastgele sayı değil, Supabase'in
--     verdiği anonim hesap (auth.uid()). Kimse başkasının yerine yazamaz.
--  2) Tablo doğrudan okunamaz. Sıralama yalnızca pota_liste / pota_sira
--     fonksiyonlarıyla gelir ve oyuncu kimliklerini hiç göstermez.
--  3) Skor yalnızca sunucunun açtığı bir "oyun" kaydına gönderilebilir.
--     Sunucu oyunun ne zaman başladığını kendi saatiyle bilir; 30 saniyelik
--     oyunda 1 milyon puan kabul edilmez. Her oyun en çok bir kez gönderilir.
--  4) Kısa sürede çok oyun açmak ve kötü/reklam isimler reddedilir.
--  5) Gönderilen her rekorun hamle kaydı saklanır; şüpheli skoru sonradan
--     inceleyip silebilirsin (en alttaki "YÖNETİM" notları).
-- ═══════════════════════════════════════════════════════════════════════

-- ─── 1. Sıralama tablosu ───────────────────────────────────────────────
create table if not exists public.pota_gunluk (
  gun date not null,
  oyuncu uuid not null,
  ad text not null check (char_length(ad) between 1 and 16),
  skor integer not null check (skor between 0 and 5000000),
  zaman timestamptz not null default now(),
  primary key (gun, oyuncu)
);
create index if not exists pota_gunluk_gun_skor_idx on public.pota_gunluk (gun, skor desc);
alter table public.pota_gunluk add column if not exists oyun uuid;
alter table public.pota_gunluk enable row level security;

-- Eski sürüm herkese tabloyu okutuyordu (oyuncu kimlikleri dahil). Kapat.
drop policy if exists "herkes okur" on public.pota_gunluk;
revoke all on public.pota_gunluk from anon, authenticated;

-- Eski kayıtların kimlikleri tarayıcıda uydurulmuştu, kimseye ait olduğu
-- kanıtlanamaz. Gerçek bir Supabase hesabına ait olmayanları sil.
delete from public.pota_gunluk g
 where not exists (select 1 from auth.users u where u.id = g.oyuncu);

-- ─── 2. Oyun kayıtları (sunucu saatiyle) ───────────────────────────────
create table if not exists public.pota_oyun (
  id uuid primary key default gen_random_uuid(),
  oyuncu uuid not null,
  gun date not null,
  basla timestamptz not null default now(),
  bitis timestamptz,
  skor integer,
  adim integer,
  kayit text
);
create index if not exists pota_oyun_oyuncu_basla on public.pota_oyun (oyuncu, basla desc);
alter table public.pota_oyun enable row level security;   -- politika yok: doğrudan erişim kapalı
revoke all on public.pota_oyun from anon, authenticated;

-- ─── 3. İsim filtresi ──────────────────────────────────────────────────
-- Listeye kelime eklemek için:  insert into pota_yasak values ('kelime', false);
-- tam=true → yalnızca ismin bir kelimesi tam olarak buysa yasak (kısa kelimeler
-- için; yoksa "sik" yasağı "ışık"ı da yakalar).
create table if not exists public.pota_yasak (kelime text primary key, tam boolean not null default false);
alter table public.pota_yasak enable row level security;
revoke all on public.pota_yasak from anon, authenticated;
insert into public.pota_yasak (kelime, tam) values
  ('orospu',false),('orosbu',false),('orusbu',false),('yarrak',false),('yarak',false),
  ('amina',false),('aminako',false),('amcik',false),('siktir',false),('sikerim',false),
  ('sikis',false),('sikik',false),('pezevenk',false),('gavat',false),('kahpe',false),
  ('kaltak',false),('ibne',false),('puust',false),('serefsiz',false),('yavsak',false),
  ('fuck',false),('shit',false),('bitch',false),('cunt',false),('nigger',false),
  ('nigga',false),('faggot',false),('whore',false),('porn',false),('hitler',false),
  ('nazi',true),('admin',false),('moderator',false),
  ('amk',true),('amq',true),('aq',true),('mk',true),('oc',true),('pic',true),('sik',true),
  ('got',true),('ananı',true),('anani',true),('sex',true),('seks',true),('ass',true)
on conflict do nothing;

-- Adı karşılaştırma için sadeleştirir: küçük harf, Türkçe harfler, 0→o 1→i 3→e
-- 4→a 5→s 7→t @→a $→s, harf dışı her şey boşluk, tekrar eden harf teke iner
-- ("orrrospu" → "orospu").
create or replace function public.pota_ad_sade(p text) returns text
language sql immutable set search_path = public as $$
  select regexp_replace(
           regexp_replace(
             lower(translate(p, 'çğıİöşüâîûÇĞÖŞÜÂÎÛ013457@$', 'cgiiosuaiuCGOSUAIUoieastas')),
             '[^a-z]+', ' ', 'g'),
           '([a-z])\1+', '\1', 'g')
$$;

-- Ad uygunsa temizlenmiş halini, değilse NULL döner.
create or replace function public.pota_ad_uygun(p text) returns text
language plpgsql stable set search_path = public as $$
declare
  a text := left(btrim(regexp_replace(coalesce(p, ''), '[[:cntrl:]\u200b-\u200f\u202a-\u202e]|\s+', ' ', 'g')), 16);
  s text;
  bitisik text;
begin
  if char_length(a) < 2 then return null; end if;
  -- Reklam: adres, alan adı, uzun sayı (telefon), @kullanıcı
  if a ~* '(https?|www|\.(com|net|org|io|gg|me|tv|xyz)\b|discord|t\.me|instagram|tiktok|youtube|[0-9]{5,}|@[a-z])'
    then return null; end if;
  s := ' ' || btrim(pota_ad_sade(a)) || ' ';
  bitisik := replace(s, ' ', '');           -- "o r o s p u" gibi aralıklı yazım
  if exists (select 1 from pota_yasak y
             where (not y.tam and (s like '%' || pota_ad_sade(y.kelime) || '%' or bitisik like '%' || pota_ad_sade(y.kelime) || '%'))
                or (y.tam and s like '% ' || pota_ad_sade(y.kelime) || ' %'))
    then return null; end if;
  return a;
end $$;

-- ─── 4. Kurallar (sayıları buradan ayarla) ─────────────────────────────
-- Puan tavanı: oyunun gerçek süresine göre. En iyi oyuncunun hızının birkaç
-- katı tutuldu; dürüst oyuncu hiç takılmamalı. Takılan olursa artır.
create or replace function public.pota_tavan(saniye numeric) returns integer
language sql immutable as $$ select (5000 + 600 * greatest(saniye, 0))::integer $$;
-- Bir oyuncu 10 dakikada en çok 40 oyun açabilir (spam kesici).
-- (PT429 / PT422 hata kodları tarayıcıya HTTP 429 / 422 olarak gider.)
-- Oyun kaydı 6 saat sonra geçersiz olur.

-- ─── 5. Oyun başlat ────────────────────────────────────────────────────
-- Oyun başında çağrılır; sunucu saatini ve UTC gününü kaydeder.
drop function if exists public.pota_oyun_baslat();
create function public.pota_oyun_baslat()
returns table (oyun uuid, gun date)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
declare
  me uuid := auth.uid();
  sayi int;
begin
  if me is null then raise exception 'giris yok'; end if;
  select count(*) into sayi from pota_oyun o
   where o.oyuncu = me and o.basla > now() - interval '10 minutes';
  if sayi >= 40 then raise exception 'cok sik' using errcode = 'PT429'; end if;
  -- eski, gönderilmemiş oyunları temizle (tablo şişmesin)
  delete from pota_oyun o where o.oyuncu = me and o.bitis is null and o.basla < now() - interval '6 hours';
  return query
    insert into pota_oyun (oyuncu, gun) values (me, (now() at time zone 'utc')::date)
    returning pota_oyun.id, pota_oyun.gun;
end $$;

-- ─── 6. Skor gönder ────────────────────────────────────────────────────
-- Eski sürümün fonksiyonu (oyuncu kimliğini tarayıcı veriyordu) kaldırılır.
drop function if exists public.pota_skor_gonder(date, uuid, text, integer);
drop function if exists public.pota_skor_gonder(uuid, text, integer, integer, text);
create function public.pota_skor_gonder(p_oyun uuid, p_ad text, p_skor integer, p_adim integer, p_kayit text)
returns text
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  o pota_oyun%rowtype;
  a text;
  gercek numeric;     -- sunucunun ölçtüğü oyun süresi (sn)
  fizik numeric;      -- oyunun kendi fizik adımlarından süre (sn, 60 adım = 1 sn)
begin
  if me is null then raise exception 'giris yok'; end if;
  select * into o from pota_oyun where id = p_oyun and oyuncu = me for update;
  if not found then raise exception 'oyun yok'; end if;
  if o.bitis is not null then raise exception 'oyun zaten gonderildi'; end if;
  if o.basla < now() - interval '6 hours' then raise exception 'oyun eskidi'; end if;

  a := pota_ad_uygun(p_ad);
  if a is null then raise exception 'ad uygun degil' using errcode = 'PT422'; end if;
  if p_skor is null or p_skor < 0 or p_skor > 5000000 then raise exception 'gecersiz skor'; end if;
  if p_adim is null or p_adim < 0 then raise exception 'gecersiz adim'; end if;
  if char_length(coalesce(p_kayit, '')) > 400000 then raise exception 'kayit cok uzun'; end if;

  gercek := extract(epoch from now() - o.basla);
  fizik  := p_adim / 60.0;
  -- Oyun gerçek zamandan hızlı akamaz (biraz pay bırakıldı).
  if fizik > gercek * 1.05 + 5 then raise exception 'sure tutarsiz'; end if;
  -- Puan, oynanan süreye göre makul olmalı.
  if p_skor > pota_tavan(fizik) then raise exception 'skor cok yuksek'; end if;
  -- Puan varsa hamle kaydı da olmalı (her bırakış kaydedilir).
  if p_skor > 0 and position('|' in coalesce(p_kayit, '')) = 0 then raise exception 'kayit yok'; end if;

  update pota_oyun set bitis = now(), skor = p_skor, adim = p_adim, kayit = p_kayit where id = o.id;

  insert into pota_gunluk (gun, oyuncu, ad, skor, oyun)
  values (o.gun, me, a, p_skor, o.id)
  on conflict (gun, oyuncu) do update
    set skor = excluded.skor, ad = excluded.ad, oyun = excluded.oyun, zaman = now()
    where excluded.skor > pota_gunluk.skor;
  -- Rekor olmayan oyunların hamle kaydını tutmaya gerek yok.
  update pota_oyun set kayit = null
   where oyuncu = me and gun = o.gun and kayit is not null
     and id <> coalesce((select g.oyun from pota_gunluk g where g.gun = o.gun and g.oyuncu = me), o.id);
  return a;
end $$;

-- ─── 6b. Adı değiştir ───────────────────────────────────────────────────
-- Oyuncunun bugünkü ve dünkü satırlarındaki adı değiştirir (skora dokunmaz).
drop function if exists public.pota_ad_degistir(text);
create function public.pota_ad_degistir(p_ad text)
returns text
language plpgsql security definer set search_path = public as $$
declare
  me uuid := auth.uid();
  a text;
begin
  if me is null then raise exception 'giris yok'; end if;
  a := pota_ad_uygun(p_ad);
  if a is null then raise exception 'ad uygun degil' using errcode = 'PT422'; end if;
  update pota_gunluk set ad = a
   where oyuncu = me and gun >= (now() at time zone 'utc')::date - 1;
  return a;
end $$;

-- ─── 7. Sıralamayı oku (kimlik göstermeden) ────────────────────────────
drop function if exists public.pota_liste(date, integer);
create function public.pota_liste(p_gun date, p_n integer default 20)
returns table (sira bigint, ad text, skor integer, ben boolean)
language sql stable security definer set search_path = public as $$
  select row_number() over (order by g.skor desc, g.zaman asc), g.ad, g.skor,
         g.oyuncu = auth.uid()
    from pota_gunluk g
   where g.gun = p_gun
   order by g.skor desc, g.zaman asc
   limit least(greatest(coalesce(p_n, 20), 1), 50)
$$;

drop function if exists public.pota_sira(date, integer);
-- p_skor boş gelirse oyuncunun o günkü kendi skoru kullanılır.
create function public.pota_sira(p_gun date, p_skor integer default null)
returns table (sira bigint, toplam bigint, skor integer)
language sql stable security definer set search_path = public as $$
  with v as (select coalesce(p_skor, (select g.skor from pota_gunluk g where g.gun = p_gun and g.oyuncu = auth.uid()), 0) as v)
  select (select count(*) from pota_gunluk g, v where g.gun = p_gun and g.skor > v.v) + 1,
         greatest((select count(*) from pota_gunluk g where g.gun = p_gun),
                  (select count(*) from pota_gunluk g, v where g.gun = p_gun and g.skor > v.v) + 1),
         (select v from v)
$$;

-- ─── 8. Kim neyi çağırabilir ───────────────────────────────────────────
-- "authenticated" = anonim giriş yapmış oyuncu. "anon" = hiç giriş yapmamış.
revoke all on function public.pota_oyun_baslat() from public, anon;
revoke all on function public.pota_skor_gonder(uuid, text, integer, integer, text) from public, anon;
revoke all on function public.pota_ad_degistir(text) from public, anon;
revoke all on function public.pota_liste(date, integer) from public;
revoke all on function public.pota_sira(date, integer) from public;
revoke all on function public.pota_ad_uygun(text) from public, anon, authenticated;
revoke all on function public.pota_ad_sade(text) from public, anon, authenticated;
revoke all on function public.pota_tavan(numeric) from public, anon, authenticated;
grant execute on function public.pota_oyun_baslat() to authenticated;
grant execute on function public.pota_skor_gonder(uuid, text, integer, integer, text) to authenticated;
grant execute on function public.pota_ad_degistir(text) to authenticated;
grant execute on function public.pota_liste(date, integer) to anon, authenticated;
grant execute on function public.pota_sira(date, integer) to anon, authenticated;

-- ═══ YÖNETİM (gerektiğinde tek tek çalıştır, yukarıdakilerle birlikte değil) ═══
-- Bugünün ilk 20'si ve oyun süreleri:
--   select g.ad, g.skor, round(o.adim/60.0) as saniye, g.oyuncu
--     from pota_gunluk g left join pota_oyun o on o.id = g.oyun
--    where g.gun = (now() at time zone 'utc')::date order by g.skor desc limit 20;
-- Şüpheli bir skoru sil:      delete from pota_gunluk where gun = '2026-12-21' and oyuncu = '<kimlik>';
-- Bir oyuncunun hamle kaydı:  select kayit from pota_oyun where id = (select oyun from pota_gunluk where gun = '2026-12-21' and oyuncu = '<kimlik>');
-- Yasak kelime ekle:          insert into pota_yasak values ('kelime', false);
