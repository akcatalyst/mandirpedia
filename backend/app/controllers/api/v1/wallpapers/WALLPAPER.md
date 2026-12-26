# Wallpapers: API guide

Still and live wallpapers for any of our apps. You add them once in **Admin → Wallpapers** and tick which apps show them. Each app gets only its own wallpapers and reports how often they are viewed, used and shared.

```
Production:        https://mandirpedia.com/api/v1/wallpapers
Your computer:     http://localhost:3000/api/v1/wallpapers
Android emulator:  http://10.0.2.2:3000/api/v1/wallpapers
```

## Which app is asking

**Every call needs the `X-App-Key` header**, reading too. It is the app's **Client key** in **Admin → App Login Settings**. The server works out the app from it, so the app never sends its own name or number. The key isn't a secret (it ships inside the app).

A wallpaper that isn't ticked for the app answers `404`, like one that doesn't exist.

| API | What it does |
|---|---|
| `GET /categories` | Categories that have wallpapers for this app. `?sort=default`, `popular` or `trending` |
| `GET /items` | List, search, filter and sort wallpapers |
| `GET /items/UUID` | One wallpaper |
| `POST /events` | Views, uses, shares and category opens, up to 50 at once |
| `POST /items/UUID/events` | One view, use or share |
| `POST /categories/SLUG/events` | One category open |
| `POST /items/UUID/like` | Like |
| `DELETE /items/UUID/like` | Remove the like |

## List wallpapers

```bash
curl -H "X-App-Key: $KEY" "$BASE/items?type=live&category=shiva&sort=popular&page=1"
```

| Parameter | Meaning | Default |
|---|---|---|
| `type` | `image` (still) or `live` | Both |
| `category` | Category `slug` | All |
| `query` | Search in title, description and tags | None |
| `featured` | `true` for featured only | All |
| `sort` | `default` (the admin's order), `latest`, `popular` or `trending` | `default` |
| `liked` | `true` for the ones this phone liked (needs `device_id`) | All |
| `device_id` | This phone's id; fills in `liked` | None |
| `page`, `per_page` | Page number, and how many per page (up to 50) | 1, 20 |

```json
{
  "wallpapers": [
    {
      "id": "0c0f3f0e-5a43-4a8e-9a39-2f6f0c1f7b11",
      "title": "Shiva on Kailash",
      "description": "Shiva on Mount Kailash. Image: Wellcome Collection, public domain.",
      "type": "live",
      "image_url": "https://ik.imagekit.io/your_id/still.jpg",
      "thumbnail_url": "https://ik.imagekit.io/your_id/still.jpg?tr=w-400",
      "video_url": "https://ik.imagekit.io/your_id/video.mp4",
      "category": { "name": "Shiva", "slug": "shiva" },
      "tags": ["shiva"],
      "featured": false,
      "created_at": "2026-12-26T10:00:00.000Z",
      "stats": { "views": 120, "uses": 34, "shares": 5, "likes": 12 },
      "liked": false
    }
  ],
  "page": 1, "per_page": 20, "total": 1, "has_more": false
}
```

- Show `thumbnail_url` in lists. Load `image_url` or `video_url` only when a wallpaper is opened or used: they are large.
- **Show `description` on the full-screen page.** It can hold the picture's credit, and some sources require it to be seen (ISRO photos: "Image: Indian Space Research Organisation (ISRO)."). It is `null` when empty.
- `video_url` is `null` for still wallpapers. For live ones `image_url` is a still picture to show while the video loads.
- `stats`, `popular` and `trending` add up all apps. The split by app is in the admin panel.

`GET /items/UUID` returns the same object under `"wallpaper"`. Categories have `name`, `slug`, `wallpapers_count`, `group`, `icon_url` and `trending`.

## Count views, uses and shares

```bash
curl -X POST "$BASE/events" -H "X-App-Key: $KEY" -H "Content-Type: application/json" -d '{
  "device_id": "8f0c…", "platform": "android", "app_version": "1.4.0",
  "events": [
    { "id": "0c0f3f0e-5a43-4a8e-9a39-2f6f0c1f7b11", "type": "view" },
    { "id": "0c0f3f0e-5a43-4a8e-9a39-2f6f0c1f7b11", "type": "use" },
    { "category": "shiva", "type": "open" }
  ]
}'
```

It answers `202` with `{ "accepted": 3 }`, the number that were new.

| `type` | Send it when |
|---|---|
| `view` | The wallpaper is opened full screen |
| `use` | It was **set as wallpaper or downloaded**, after that succeeded |
| `share` | The share sheet was opened |

Each counts **once per phone, per wallpaper, per day**, so repeated taps don't add up.

`device_id` is a random id each app makes **once per install** and keeps. Don't share one id between our apps, or use the Android id: the second app's events on the same day would be skipped as repeats.

## Rate limits

Per IP address: 300 a minute for each group of calls (items, categories), 60 a minute for events, 60 a minute for likes. Over the limit the answer is `429` with a `Retry-After` header.

## Setting a live wallpaper

- **Android:** needs native code in the app, a `WallpaperService` that plays the downloaded MP4.
- **iPhone:** apps can't set wallpapers. Save the file to Photos and let the user set it; an MP4 must first be turned into a Live Photo. `?type=image` lists only still ones.

## Errors

| Status | `error.code` | Why |
|---|---|---|
| 401 | `unknown_app` | `X-App-Key` is missing, wrong or switched off |
| 404 | `not_found` | No such wallpaper or category for this app |
| 422 | `device_id_missing` | Events and likes need `device_id` |
| 422 | `invalid_type` | Unknown event type (single events only; batches skip them) |
| 429 | `too_many_requests` | Slow down |

## Adding wallpapers

In **Admin → Wallpapers**, tick the apps and **Published**. Only use pictures we may publish: our own, public domain, CC0, or with the owner's permission. Pictures from Pinterest or Google Images usually belong to someone else. If a source asks for a credit, put it at the end of the description.

## Adding a new app

Add it to `backend/app/models/concerns/app_source.rb` with the next unused number, deploy, then create its row in **Admin → App Login Settings** to get its key.
