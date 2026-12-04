# Provider Melolo — catatan riset (APK 5.5.6)

Sumber: `Melolo_5.5.6.apks` (base.apk 153 MB) decompile + pemindaian dex mentah.
Paket: `com.worldance.drama` · AID: `645713` · versionCode: `55619`.

## Host

| Peran | Host |
| --- | --- |
| API bisnis | `https://api.tmtreader.com` / `https://api31-normal-myb.tmtreader.com` |
| Registrasi perangkat / log | `https://log.byteoversea.com/service/2/device_register/`, `https://log.tmtreader.com` |
| Passport (login) | `https://passport.tmtreader.com` |

## Model auth

- Tidak ada token bootstrap seperti Dramabox (`tn: Bearer`).
- Permintaan bergantung pada header anti-bot gaya ByteDance:
  - `X-Gorgon`, `X-Argus`, `X-Ladon`, `X-Khronos` (timestamp).
  - `x-common-params-v2` (parameter perangkat: `iid`, `device_id`,
    `openudid`, `cdid`, `aid`, `version_code`, ...).
  - Cookie: `install_id`, `odin_tt`, `msToken`, `ttreq`.
- Header tanda tangan ditangani di library native `libsscronet.so`
  (Cronet); string hanya muncul sebagai konstanta di `classes16.dex`.
- Token sesi pengguna ada (`GET /i18n_novel/reader/user/token/v1/`) tetapi
  diperoleh setelah login passport, bukan untuk akses API umum.

## Endpoint (135 ditemukan)

### Beranda / konfigurasi
- `GET /i18n_novel/userapi/get_config/v1/`
- `GET /i18n_novel/userapi/get_frontier_config/v1/`
- `GET /i18n_novel/userapi/get_homepage/v1/`

### Pencarian
- `GET /i18n_novel/search/front_page/v1/`
- `GET /i18n_novel/search/page/v1/`
- `GET /i18n_novel/search/suggest/v1/`
- `GET /i18n_novel/search/scroll_recommend/v1/`

### Buku / baca
- `GET /i18n_novel/book/books/detail/`
- `GET /i18n_novel/book/directory/info/v1/`
- `GET /i18n_novel/book/category/list/v1/`
- `GET /i18n_novel/reader/items/full/`
- `GET /i18n_novel/reader/book_history/list/v1/`
- `GET /i18n_novel/reader/history/list/v1/`
- `GET /i18n_novel/reader/user/token/v1/`
- Rak buku: add/delete/list/sync (`/i18n_novel/book/bookshelf/*/v1/`)
- Langganan: subscribe/cancel/list (`/i18n_novel/book/subscription/*/v1/`)

### Pemutar video
- `POST /novel/player/video_detail/v1/`
- `POST /novel/player/video_model/v1/`
- `POST /novel/player/multi_video_detail/v1/`
- `POST /novel/player/multi_video_model/v1/`

### Pengguna / profil / vip
- `GET /i18n_novel/userapi/get_profile/v1/`
- `GET /i18n_novel/userapi/get_vip_info/v1/`
- `POST /i18n_novel/userapi/set_profile/v1/`
- `POST /i18n_novel/userapi/report_user_info/v1/`
- `POST /i18n_novel/userapi/sync_user_data/v1/`

### UGC (komentar/balasan)
- Tambah/hapus/digg/lapor/perbarui komentar dan balasan di
  `/i18n_novel/ugc/.../v1/`.

### Perdagangan / pesanan VIP
- `/i18n_novel/trade/vip/product_list(v3)/v1/`
- `/i18n_novel/trade/vip/create_subscribe_order_v3/v1/`
- `/i18n_novel/trade/vip/popup/v1/`

### Pesan
- `/reading/msgapi/*` (daftar, belum dibaca, notifikasi, red_dot, sinkronisasi).

## Implikasi untuk MeloloWrapper

- Kirim profil perangkat statis bawaan (header + cookie dari perangkat hasil
  capture) untuk akses nol-konfigurasi ke endpoint publik.
- Izinkan pengguna meng-override header (BYOH) lewat opsi constructor.
- Registrasi/login (passport, `device_register`) memerlukan tanda tangan
  native X-Gorgon/X-Argus; penggunaan ulang SignerPy /
  x-gorogn-khronos-argus-ladon menjadi item riset berikutnya.
