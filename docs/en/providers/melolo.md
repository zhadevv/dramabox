# Melolo provider — research note (APK 5.5.6)

Source: `Melolo_5.5.6.apks` (base.apk 153 MB) decompiled + raw dex scan.
Package: `com.worldance.drama` · AID: `645713` · versionCode: `55619`.

## Hosts

| Role | Host |
| --- | --- |
| Business API | `https://api.tmtreader.com` / `https://api31-normal-myb.tmtreader.com` |
| Device register / log | `https://log.byteoversea.com/service/2/device_register/`, `https://log.tmtreader.com` |
| Passport (login) | `https://passport.tmtreader.com` |

## Auth model

- No bootstrap token like Dramabox (`tn: Bearer`).
- Requests rely on ByteDance-style anti-bot headers:
  - `X-Gorgon`, `X-Argus`, `X-Ladon`, `X-Khronos` (timestamp).
  - `x-common-params-v2` (device params: `iid`, `device_id`, `openudid`,
    `cdid`, `aid`, `version_code`, ...).
  - Cookies: `install_id`, `odin_tt`, `msToken`, `ttreq`.
- The signature headers are handled in the native lib `libsscronet.so`
  (Cronet); strings appear in `classes16.dex` only as constants.
- User session tokens exist (`GET /i18n_novel/reader/user/token/v1/`) but are
  obtained after passport login, not for generic API access.

## Endpoints (135 discovered)

### Home / config
- `GET /i18n_novel/userapi/get_config/v1/`
- `GET /i18n_novel/userapi/get_frontier_config/v1/`
- `GET /i18n_novel/userapi/get_homepage/v1/`

### Search
- `GET /i18n_novel/search/front_page/v1/`
- `GET /i18n_novel/search/page/v1/`
- `GET /i18n_novel/search/suggest/v1/`
- `GET /i18n_novel/search/scroll_recommend/v1/`

### Books / reading
- `GET /i18n_novel/book/books/detail/`
- `GET /i18n_novel/book/directory/info/v1/`
- `GET /i18n_novel/book/category/list/v1/`
- `GET /i18n_novel/reader/items/full/`
- `GET /i18n_novel/reader/book_history/list/v1/`
- `GET /i18n_novel/reader/history/list/v1/`
- `GET /i18n_novel/reader/user/token/v1/`
- Bookshelf: add/delete/list/sync (`/i18n_novel/book/bookshelf/*/v1/`)
- Subscription: subscribe/cancel/list (`/i18n_novel/book/subscription/*/v1/`)

### Video player
- `POST /novel/player/video_detail/v1/`
- `POST /novel/player/video_model/v1/`
- `POST /novel/player/multi_video_detail/v1/`
- `POST /novel/player/multi_video_model/v1/`

### User / profile / vip
- `GET /i18n_novel/userapi/get_profile/v1/`
- `GET /i18n_novel/userapi/get_vip_info/v1/`
- `POST /i18n_novel/userapi/set_profile/v1/`
- `POST /i18n_novel/userapi/report_user_info/v1/`
- `POST /i18n_novel/userapi/sync_user_data/v1/`

### UGC (comments/replies)
- Add/delete/digg/report/update comments and replies under
  `/i18n_novel/ugc/.../v1/`.

### Trade / VIP orders
- `/i18n_novel/trade/vip/product_list(v3)/v1/`
- `/i18n_novel/trade/vip/create_subscribe_order_v3/v1/`
- `/i18n_novel/trade/vip/popup/v1/`

### Messaging
- `/reading/msgapi/*` (list, unread, notify, red_dot, sync).

## Implications for MeloloWrapper

- Ship a built-in static device profile (headers + cookies from a captured
  device) for zero-config access to public endpoints.
- Allow users to override headers (BYOH) via constructor options.
- Register/login (passport, `device_register`) requires the native
  X-Gorgon/X-Argus signature; reuse of SignerPy / x-gorogn-khronos-argus-
  ladon is a later research item.
