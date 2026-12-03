DROP POLICY IF EXISTS "Store owner can delete orders" ON public.orders;

REVOKE DELETE ON public.orders FROM PUBLIC, anon, authenticated;
