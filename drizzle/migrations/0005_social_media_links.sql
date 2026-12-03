ALTER TABLE public.settings
  ADD COLUMN IF NOT EXISTS facebook_url text,
  ADD COLUMN IF NOT EXISTS instagram_url text,
  ADD COLUMN IF NOT EXISTS tiktok_url text;

UPDATE public.settings
SET
  facebook_url = 'https://www.facebook.com/share/1EDDLNxXrg/?mibextid=wwXIfr',
  instagram_url = 'https://www.instagram.com/emmystargadget?knvt=MW02bGprb3k5YmM4Zg%3D%3D&utm_source=qr',
  tiktok_url = 'https://www.tiktok.com/@emmy_star02?_r=1&_t=ZS-9BqQbPSBTjp'
WHERE id = 1;
