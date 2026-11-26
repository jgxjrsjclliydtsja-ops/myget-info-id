// Secure server-side placeholder. Do not expose service-role keys in browser code.
// Before enabling: verify Supabase JWT, check admin_roles, validate allowed status,
// and perform the update in a database transaction with an audit log.
export default async () => new Response(JSON.stringify({
  error: "Admin endpoint belum dikonfigurasi. Implementasikan verifikasi JWT dan role admin sebelum digunakan."
}), { status: 501, headers: { "content-type": "application/json" } });
