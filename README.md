# MyGet Info • ID — Netlify Starter

Paket ini berisi tampilan dashboard mobile dan kerangka awal untuk deployment Netlify.

## Jalankan lokal
1. Ekstrak ZIP.
2. Pasang Node.js.
3. Di folder proyek jalankan `npm install`.
4. Jalankan `npm run dev`.
5. Buka URL lokal yang diberikan Netlify CLI.

## Deploy ke Netlify
1. Unggah folder proyek ke repository GitHub.
2. Di Netlify pilih **Add new site → Import an existing project**.
3. Pilih repository tersebut.
4. Publish directory: `.`.
5. Deploy.

## Status fitur
- Navigasi dashboard, menu drawer, pemilihan nominal/negara, dan interaksi UI: tersedia sebagai starter frontend.
- Saldo, deposit, pembayaran QRIS/transfer, order nomor, stok live, OTP, referral, autentikasi Google, AI, dan panel admin: BELUM aktif untuk transaksi nyata.
- File `supabase/schema.sql` adalah skema awal, bukan backend produksi lengkap.
- Endpoint admin sengaja mengembalikan 501 sampai autentikasi dan otorisasi admin diterapkan.

## Konfigurasi produksi yang masih diperlukan
- Buat proyek Supabase.
- Jalankan dan tinjau `supabase/schema.sql`.
- Atur Supabase Auth, Google OAuth, Storage, dan RLS.
- Tambahkan Netlify environment variables untuk URL dan key Supabase (gunakan secret server-side untuk fungsi).
- Integrasikan payment gateway resmi dengan webhook terverifikasi.
- Integrasikan penyedia nomor/OTP yang sah.
- Implementasikan Netlify Functions untuk deposit, pembelian atomik, refund, referral, OTP, AI, dan admin.
- Jangan pernah menyimpan password, service-role key, token bot, atau API key di frontend.

## Penting
Nominal saldo di tampilan tidak dibuat-buat: starter ini tidak mengarang saldo pengguna. Bukti transfer/foto tidak cukup untuk mengonfirmasi pembayaran secara otomatis. Verifikasi harus berasal dari payment gateway/bank atau pemeriksaan admin yang sah.

\n## QRIS RNSTORE\nGambar QRIS yang diberikan telah ditambahkan pada halaman Isi Saldo. Pengguna dapat melihat dan memindai QRIS tersebut. Konfirmasi pembayaran tetap manual sampai payment gateway/webhook resmi dikonfigurasi; jangan otomatis menambah saldo hanya berdasarkan unggahan gambar bukti.\n