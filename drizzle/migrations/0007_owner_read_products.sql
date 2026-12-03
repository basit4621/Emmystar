DROP POLICY IF EXISTS "Store owner can read products" ON public.products;

CREATE POLICY "Store owner can read products" ON public.products
FOR SELECT TO authenticated
USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'owner');
