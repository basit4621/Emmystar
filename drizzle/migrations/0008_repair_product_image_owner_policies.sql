DROP POLICY IF EXISTS "Owner can read product images" ON storage.objects;
DROP POLICY IF EXISTS "Owner can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Owner can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Owner can delete product images" ON storage.objects;
DROP POLICY IF EXISTS "Store owner can read product images" ON storage.objects;
DROP POLICY IF EXISTS "Store owner can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Store owner can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Store owner can delete product images" ON storage.objects;

CREATE POLICY "Store owner can read product images" ON storage.objects
FOR SELECT TO authenticated
USING (bucket_id = 'product-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');

CREATE POLICY "Store owner can upload product images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'product-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');

CREATE POLICY "Store owner can update product images" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'product-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner')
WITH CHECK (bucket_id = 'product-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');

CREATE POLICY "Store owner can delete product images" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'product-images' AND (auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
