/**
 * Google girişdən sonra bu ünvana qaytarır (Supabase → Redirect URLs). Ayrıca səhifə yoxdur:
 * ?code= parametri ilə birlikdə kabinetə keçir, sessiyanı orada brauzer açır.
 */
export function GET(request: Request) {
  return new Response(null, { status: 307, headers: { Location: `/panel${new URL(request.url).search}` } });
}
