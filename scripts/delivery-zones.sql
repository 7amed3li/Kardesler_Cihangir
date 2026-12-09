-- Kardeşler Kebap: per-neighborhood delivery zones (delivery_zones)
--
-- Source: the shop's Yemeksepeti partner panel delivery-area settings,
-- photographed and transcribed on 2026-12-09 (155 zones across the 4
-- districts the website serves: Beşiktaş, Beyoğlu, Fatih, Şişli).
-- Kağıthane is not a website delivery district and is not seeded here.
--
-- The cart reads a zone's minimum instead of the flat district minimum;
-- the public /[lang]/delivery-areas page lists the open zones from this
-- same table. Owners edit rows from the admin panel (Teslimat Bölgeleri).
--
-- Safe to run more than once: the table and policy are created only
-- when missing, and the seed upserts on (district, neighborhood).

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.delivery_zones (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    district text NOT NULL,
    neighborhood text NOT NULL,
    active boolean NOT NULL DEFAULT true,
    min_order numeric NOT NULL DEFAULT 0,
    note text,
    updated_at timestamptz NOT NULL DEFAULT now(),
    UNIQUE (district, neighborhood),
    CONSTRAINT delivery_zones_district_check
        CHECK (district IN ('Beyoğlu', 'Şişli', 'Beşiktaş', 'Fatih')),
    CONSTRAINT delivery_zones_min_order_check
        CHECK (min_order >= 0 AND min_order <= 100000)
);

-- Defense in depth for databases where the table already exists
-- without the CHECK constraints (the admin API writes through the
-- service role, which bypasses RLS, so these constraints are the
-- database-level backstop for the route validation).
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'delivery_zones_district_check') THEN
        ALTER TABLE public.delivery_zones ADD CONSTRAINT delivery_zones_district_check
            CHECK (district IN ('Beyoğlu', 'Şişli', 'Beşiktaş', 'Fatih'));
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'delivery_zones_min_order_check') THEN
        ALTER TABLE public.delivery_zones ADD CONSTRAINT delivery_zones_min_order_check
            CHECK (min_order >= 0 AND min_order <= 100000);
    END IF;
END $$;

ALTER TABLE public.delivery_zones ENABLE ROW LEVEL SECURITY;

-- Public read access (same shape as the items table policy in schema.sql);
-- writes happen only through the admin API with the service role key.
DROP POLICY IF EXISTS "Enable read access for all users on delivery_zones" ON public.delivery_zones;
CREATE POLICY "Enable read access for all users on delivery_zones"
    ON public.delivery_zones FOR SELECT USING (true);

INSERT INTO public.delivery_zones (district, neighborhood, active, min_order, note) VALUES
    ('Beşiktaş', 'Abbasağa Mh.', true, 2000, NULL),
    ('Beşiktaş', 'Akat Mh.', true, 3000, NULL),
    ('Beşiktaş', 'Arnavutköy Mh.', false, 3000, NULL),
    ('Beşiktaş', 'Balmumcu Mh.', true, 3000, NULL),
    ('Beşiktaş', 'Bebek Mh.', false, 3000, NULL),
    ('Beşiktaş', 'Cihannüma Mh.', true, 2000, NULL),
    ('Beşiktaş', 'Dikilitaş Mh.', true, 2000, NULL),
    ('Beşiktaş', 'Etiler Mh.', true, 3000, NULL),
    ('Beşiktaş', 'Galatasaray Adası', false, 0, NULL),
    ('Beşiktaş', 'Gayrettepe Mh.', true, 2500, NULL),
    ('Beşiktaş', 'Konaklar Mh.', false, 2000, NULL),
    ('Beşiktaş', 'Kuruçeşme Mh.', false, 3000, NULL),
    ('Beşiktaş', 'Kültür Mh.', false, 3000, NULL),
    ('Beşiktaş', 'Levazım Mh.', false, 3000, NULL),
    ('Beşiktaş', 'Levent Mh.', true, 2500, NULL),
    ('Beşiktaş', 'Mecidiye Mh.', true, 1000, NULL),
    ('Beşiktaş', 'Muradiye Mh.', true, 1500, NULL),
    ('Beşiktaş', 'Nisbetiye Mh.', true, 4000, NULL),
    ('Beşiktaş', 'Ortaköy Mh.', true, 4000, NULL),
    ('Beşiktaş', 'Sinanpaşa Mh.', true, 1500, NULL),
    ('Beşiktaş', 'Türkali Mh.', true, 1500, NULL),
    ('Beşiktaş', 'Ulus Mh.', false, 3500, NULL),
    ('Beşiktaş', 'Vişnezade Mh.', true, 1800, NULL),
    ('Beşiktaş', 'Yıldız Mh.', true, 2500, NULL),
    ('Beyoğlu', 'Arap Cami Mh.', true, 500, NULL),
    ('Beyoğlu', 'Asmalı Mescit Mh.', true, 500, NULL),
    ('Beyoğlu', 'Bedrettin Mh.', true, 500, NULL),
    ('Beyoğlu', 'Bereketzade Mh.', true, 500, NULL),
    ('Beyoğlu', 'Bostan Mh.', true, 500, NULL),
    ('Beyoğlu', 'Bülbül Mh.', true, 500, NULL),
    ('Beyoğlu', 'Camiikebir Mh.', true, 500, NULL),
    ('Beyoğlu', 'Cihangir Mh.', true, 400, NULL),
    ('Beyoğlu', 'Çatma Mescit Mh.', true, 500, NULL),
    ('Beyoğlu', 'Çukur Mh.', true, 1500, NULL),
    ('Beyoğlu', 'Emekyemez Mh.', true, 500, NULL),
    ('Beyoğlu', 'Evliya Çelebi Mh.', true, 800, NULL),
    ('Beyoğlu', 'Fetihtepe Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Firuzağa Mh.', true, 400, NULL),
    ('Beyoğlu', 'Gümüşsuyu Mh.', true, 400, NULL),
    ('Beyoğlu', 'Hacıahmet Mh.', true, 800, NULL),
    ('Beyoğlu', 'Hacımimi Mh.', true, 500, NULL),
    ('Beyoğlu', 'Halıcıoğlu Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Hüseyinağa Mh.', true, 500, NULL),
    ('Beyoğlu', 'İstiklal Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Kadımehmet Efendi Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Kalyoncu Kulluğu Mh.', true, 600, NULL),
    ('Beyoğlu', 'Kamer Hatun Mh.', true, 600, NULL),
    ('Beyoğlu', 'Kaptanpaşa Mh.', true, 900, NULL),
    ('Beyoğlu', 'Katip Mustafa Çelebi Mh.', true, 500, NULL),
    ('Beyoğlu', 'Keçeci Piri Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Kemankeş Karamustafa Paşa Mh.', true, 500, NULL),
    ('Beyoğlu', 'Kılıçali Paşa Mh.', true, 350, NULL),
    ('Beyoğlu', 'Kocatepe Mh.', true, 500, NULL),
    ('Beyoğlu', 'Kulaksız Mh.', true, 750, NULL),
    ('Beyoğlu', 'Kuloğlu Mh.', true, 300, NULL),
    ('Beyoğlu', 'Küçük Piyale Mh.', true, 800, NULL),
    ('Beyoğlu', 'Müeyyetzade Mh.', true, 600, NULL),
    ('Beyoğlu', 'Ömer Avni Mh.', true, 500, NULL),
    ('Beyoğlu', 'Örnektepe Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Piri Paşa Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Piyalepaşa Mh.', true, 800, NULL),
    ('Beyoğlu', 'Pürtelaş Hasan Efendi Mh.', true, 400, NULL),
    ('Beyoğlu', 'Sururi Mehmet Efendi Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Sütlüce Mh.', true, 1000, NULL),
    ('Beyoğlu', 'Şahkulu Mh.', true, 500, NULL),
    ('Beyoğlu', 'Şehit Muhtar Mh.', true, 500, NULL),
    ('Beyoğlu', 'Tomtom Mh.', true, 400, NULL),
    ('Beyoğlu', 'Yahya Kahya Mh.', true, 600, NULL),
    ('Beyoğlu', 'Yenişehir Mh.', true, 800, NULL),
    ('Fatih', 'Aksaray Mh.', true, 2500, NULL),
    ('Fatih', 'Akşemsettin Mh.', true, 4000, NULL),
    ('Fatih', 'Alemdar Mh. - Cağaloğlu Blg.', true, 4000, NULL),
    ('Fatih', 'Alemdar Mh. - Sarnıç Blg.', true, 4000, NULL),
    ('Fatih', 'Ali Kuşçu Mh.', true, 2000, NULL),
    ('Fatih', 'Atikali Mh.', true, 2500, NULL),
    ('Fatih', 'Ayvansaray Mh.', true, 2000, NULL),
    ('Fatih', 'Balabanağa Mh.', true, 3000, NULL),
    ('Fatih', 'Balat Mh.', true, 2000, NULL),
    ('Fatih', 'Beyazıt Mh.', true, 3000, NULL),
    ('Fatih', 'Binbirdirek Mh.', true, 2500, NULL),
    ('Fatih', 'Cankurtaran Mh.', true, 2000, NULL),
    ('Fatih', 'Cerrahpaşa Mh.', true, 4000, NULL),
    ('Fatih', 'Cibali Mh.', true, 2000, NULL),
    ('Fatih', 'Demirtaş Mh.', true, 3000, NULL),
    ('Fatih', 'Derviş Ali Mh.', true, 2000, NULL),
    ('Fatih', 'Emin Sinan Mh.', true, 2500, NULL),
    ('Fatih', 'Hacı Kadın Mh.', true, 3000, NULL),
    ('Fatih', 'Haseki Sultan Mh.', true, 2500, NULL),
    ('Fatih', 'Hırka-i Şerif Mh.', true, 2500, NULL),
    ('Fatih', 'Hobyar Mh. - Büyük Postane Cad. Blg.', true, 2500, NULL),
    ('Fatih', 'Hobyar Mh. - Reşadiye Cad. Blg.', true, 2500, NULL),
    ('Fatih', 'Hoca Gıyasettin Mh.', true, 2500, NULL),
    ('Fatih', 'Hoca Paşa Mh.', true, 1500, NULL),
    ('Fatih', 'İskenderpaşa Mh.', true, 3000, NULL),
    ('Fatih', 'Kalenderhane Mh.', true, 2500, NULL),
    ('Fatih', 'Karagümrük Mh.', true, 4000, NULL),
    ('Fatih', 'Katip Kasım Mh.', true, 2500, NULL),
    ('Fatih', 'Kemal Paşa Mh.', true, 2000, NULL),
    ('Fatih', 'Koca Mustafapaşa Mh.', true, 3000, NULL),
    ('Fatih', 'Küçük Ayasofya Mh.', true, 2500, NULL),
    ('Fatih', 'Mercan Mh.', true, 3000, NULL),
    ('Fatih', 'Mesih Paşa Mh.', true, 3000, NULL),
    ('Fatih', 'Mevlanakapı Mh.', true, 3000, NULL),
    ('Fatih', 'Mimar Hayrettin Mh.', true, 3000, NULL),
    ('Fatih', 'Mimar Kemalettin', true, 2500, NULL),
    ('Fatih', 'Mimar Kemalettin Mh.', true, 3000, NULL),
    ('Fatih', 'Molla Fenari Mh.', true, 3000, NULL),
    ('Fatih', 'Molla Gürani Mh.', true, 3000, NULL),
    ('Fatih', 'Molla Hüsrev Mh.', true, 3000, NULL),
    ('Fatih', 'Muhsine Hatun Mh.', true, 3000, NULL),
    ('Fatih', 'Nişanca Mh.', true, 3000, NULL),
    ('Fatih', 'Rüstem Paşa Mh.', true, 2500, NULL),
    ('Fatih', 'Saraç İshak Mh.', true, 3000, NULL),
    ('Fatih', 'Sarıdemir Mh.', true, 2000, NULL),
    ('Fatih', 'Seyyid Ömer Mh.', true, 3000, NULL),
    ('Fatih', 'Silivrikapı Mh.', true, 3000, NULL),
    ('Fatih', 'Sultan Ahmet Mh.', true, 2000, NULL),
    ('Fatih', 'Sururi Mh.', true, 1500, NULL),
    ('Fatih', 'Süleymaniye Mh.', true, 2000, NULL),
    ('Fatih', 'Sümbül Efendi Mh.', true, 3000, NULL),
    ('Fatih', 'Şehremini Mh.', true, 3000, NULL),
    ('Fatih', 'Şehsuvar Bey Mh.', true, 1800, NULL),
    ('Fatih', 'Tahtakale Mh.', true, 3000, NULL),
    ('Fatih', 'Taya Hatun Mh.', true, 3000, NULL),
    ('Fatih', 'Topkapı Mh.', true, 4000, NULL),
    ('Fatih', 'Yavuz Sinan Mh.', true, 3000, NULL),
    ('Fatih', 'Yavuz Sultan Selim Mh.', true, 3000, NULL),
    ('Fatih', 'Yedikule Mh.', true, 4000, NULL),
    ('Fatih', 'Zeyrek Mh.', true, 2000, NULL),
    ('Şişli', '19 Mayıs Mh.', true, 1000, NULL),
    ('Şişli', 'Bozkurt Mh.', true, 1000, NULL),
    ('Şişli', 'Cumhuriyet Mh.', true, 800, NULL),
    ('Şişli', 'Duatepe Mh.', true, 800, NULL),
    ('Şişli', 'Ergenekon Mh.', true, 1000, NULL),
    ('Şişli', 'Esentepe Plazalar Blg.', true, 2500, 'fotoğraftan doğrulanamadı, kontrol edilecek'),
    ('Şişli', 'Esentepe Zincirlikuyu Blg.', false, 2500, NULL),
    ('Şişli', 'Eskişehir Mh.', true, 800, NULL),
    ('Şişli', 'Feriköy Mh.', true, 800, NULL),
    ('Şişli', 'Fulya Mh.', true, 2000, NULL),
    ('Şişli', 'Gülbahar Mh.', true, 1700, NULL),
    ('Şişli', 'Halaskargazi Mh.', true, 800, NULL),
    ('Şişli', 'Halide Edip Adıvar Mh.', true, 1000, NULL),
    ('Şişli', 'Halil Rifat Paşa Mh.', true, 1500, NULL),
    ('Şişli', 'Harbiye Mh.', true, 1000, NULL),
    ('Şişli', 'İnönü Mh.', true, 1000, NULL),
    ('Şişli', 'İzzet Paşa Mh.', true, 1000, NULL),
    ('Şişli', 'Kaptan Paşa Mh.', true, 800, 'fotoğraftan doğrulanamadı, kontrol edilecek'),
    ('Şişli', 'Kuştepe Mh.', true, 2500, NULL),
    ('Şişli', 'Mahmut Şevket Paşa Mh.', true, 1500, NULL),
    ('Şişli', 'Mecidiyeköy Mh.', true, 1700, NULL),
    ('Şişli', 'Merkez Mh.', true, 1000, NULL),
    ('Şişli', 'Meşrutiyet Mh.', true, 1000, NULL),
    ('Şişli', 'Paşa Mh.', true, 1100, NULL),
    ('Şişli', 'Teşvikiye Mh.', true, 1500, NULL),
    ('Şişli', 'Yayla Mh.', true, 1000, NULL)
ON CONFLICT (district, neighborhood) DO UPDATE SET
    active = EXCLUDED.active,
    min_order = EXCLUDED.min_order,
    note = EXCLUDED.note,
    updated_at = now();

-- Audit trail for zone changes (mirrors public.price_history in
-- schema.sql). The admin API writes one row per create, update, or
-- delete in the same request as the change itself, through the service
-- role, with modified_by taken from the verified session. A missing
-- history row means the API call failed, by design. zone_id uses
-- ON DELETE SET NULL so the history survives a hard delete of the zone.
CREATE TABLE IF NOT EXISTS public.delivery_zone_history (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    zone_id uuid REFERENCES public.delivery_zones(id) ON DELETE SET NULL,
    district text,
    neighborhood text,
    action text NOT NULL CHECK (action IN ('create', 'update', 'delete')),
    old_active boolean,
    new_active boolean,
    old_min_order numeric,
    new_min_order numeric,
    modified_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.delivery_zone_history ENABLE ROW LEVEL SECURITY;

-- Role helper from schema.sql (same definition); CREATE OR REPLACE
-- keeps this file self-contained and safe to run on its own.
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT AS $$
  SELECT COALESCE(
    current_setting('request.jwt.claims', true)::json->'user_metadata'->>'role',
    'user'
  );
$$ LANGUAGE SQL STABLE;

-- History is readable only by owner and developer sessions. There are
-- deliberately no INSERT, UPDATE, or DELETE policies: writes arrive
-- only through the service role in the admin API, and history rows are
-- never editable through the app.
DROP POLICY IF EXISTS "Owner and developer read access on delivery_zone_history" ON public.delivery_zone_history;
CREATE POLICY "Owner and developer read access on delivery_zone_history"
    ON public.delivery_zone_history FOR SELECT
    USING (public.get_user_role() IN ('owner', 'developer'));
