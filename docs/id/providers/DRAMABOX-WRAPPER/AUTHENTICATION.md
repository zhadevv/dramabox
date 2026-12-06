# DramaboxWrapper — Authentication

## Bootstrap token

1. Bangun profil perangkat (brand, model, os, pline, locale).
2. Tanda tangani `timestamp={ts}{body}{deviceId}{androidId}` dengan
   RSA-SHA256 memakai kunci privat dari APK.
3. POST `/drama-box/ap001/bootstrap` ke setiap host berurutan:
   - `config.baseUrl` (`sapi.dramaboxdb.com`)
   - `config.alternateBaseUrls` (`sapi.dramaboxapp.com`,
     `sapih3.dramaboxdb.com`, `sapih3.dramaboxvideo.com`)
4. Sukses pertama menyimpan token; token dikirim sebagai `tn: Bearer ...`
   pada request berikutnya dan ditandatangani ulang setiap kali.

## Fallback

Jika semua host gagal (mis. IP datacenter diblokir), wrapper fallback ke
Generator Token zhadevv (`config.tokenFallbackUrl`).

## Proxy

Kedua jalur menghormati `config.proxy` / `options.proxy` (http/https/socks5).
