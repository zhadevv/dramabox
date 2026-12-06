# MeloloWrapper — Authentication

Melolo tidak punya token bootstrap seperti Dramabox. Permintaan bergantung
pada header anti-bot gaya ByteDance:

- `X-Gorgon`, `X-Argus`, `X-Ladon` — dihasilkan library native Cronet
  (`libsscronet.so`); tidak dapat direplikasi murni JS saat ini.
- `X-Khronos` — timestamp.
- `x-common-params-v2` — payload perangkat (`iid`, `device_id`,
  `openudid`, `cdid`, `aid`, `version_code`, ...).
- Cookie — `install_id`, `odin_tt`, `msToken`, `ttreq`.

## Strategi

- Wrapper mengirim **profil perangkat statis** dari perangkat hasil reverse
  engineering, cukup untuk endpoint publik.
- Pengguna dapat menimpa header apa pun via `options.headers` (BYOH):
  ```js
  new MeloloWrapper({
    headers: { cookie: 'install_id=...', 'x-gorgon': '...', 'x-argus': '...' }
  });
  ```
- Pekerjaan mendatang dapat mengimplementasikan registrasi perangkat
  (`/service/2/device_register/`) dan penandaan memakai referensi algoritma
  ByteDance (mis. SignerPy, x-gorogn-khronos-argus-ladon).
