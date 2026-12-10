-- Klik tombol WhatsApp di website (dibaca Tiska Ops lewat /api/wa-klik).
-- Idempotent: aman dijalankan ulang.

create table if not exists wa_klik (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now(),
  halaman text not null,
  tombol text not null default ''
);
create index if not exists wa_klik_waktu on wa_klik (waktu);

-- RLS tanpa policy: hanya server (service role) yang bisa membaca/menulis.
alter table wa_klik enable row level security;

-- Ringkasan `hari` hari terakhir + periode yang sama sebelumnya. Hari dihitung WIB.
create or replace function wa_klik_ringkas(hari int default 28) returns jsonb
language sql stable as $$
  with r as (
    select waktu, halaman, tombol, waktu >= now() - make_interval(days => hari) as kini
    from wa_klik
    where waktu >= now() - make_interval(days => hari * 2)
  )
  select jsonb_build_object(
    'hari', hari,
    'kini', (select count(*) from r where kini),
    'lalu', (select count(*) from r where not kini),
    'perHari', (select coalesce(jsonb_agg(jsonb_build_object('tanggal', d, 'klik', n) order by d), '[]'::jsonb)
                from (select (waktu at time zone 'Asia/Jakarta')::date d, count(*) n from r where kini group by 1) x),
    'halaman', (select coalesce(jsonb_agg(jsonb_build_object('kunci', k, 'klik', n) order by n desc, k), '[]'::jsonb)
                from (select halaman k, count(*) n from r where kini group by 1 order by 2 desc, 1 limit 15) x),
    'tombol', (select coalesce(jsonb_agg(jsonb_build_object('kunci', k, 'klik', n) order by n desc, k), '[]'::jsonb)
               from (select tombol k, count(*) n from r where kini group by 1 order by 2 desc, 1 limit 15) x)
  );
$$;

revoke all on function wa_klik_ringkas(int) from public, anon, authenticated;
