# Popular, Trending, Latest and Likes: API guide (Prompt AI and Mehndi)

**Status: built** (December 2026). Everything here is optional for the apps: an app that doesn't send `sort`, events or likes keeps working exactly as before. New fields in replies are simply ignored by older app versions.

What this adds to both content apps:

1. **Latest**, **Popular** and **Trending** lists of items.
2. **Counts** on every item (views, saves or copies, shares, likes).
3. **Likes** (favourites): like, unlike, and a "My favourites" list per phone.
4. **Popular** and **Trending** order for **categories**, a **Trending** badge, and an admin-set **group** (section heading) and **icon**.
5. **Events** the apps send when someone views, copies, saves or shares an item, or opens a category.

The two apps share one implementation, so everything works the same in both:

| | Prompt AI | Mehndi |
|---|---|---|
| Base path | `https://mandirpedia.com/api/v1/prompt_ai` | `https://mandirpedia.com/api/v1/mehndi` |
| Items | `prompts` | `designs` |
| Count on categories | `prompts_count` | `designs_count` |
| The "use" action | `copy` (prompt text copied) → `stats.copies` | `save` (image saved / downloaded) → `stats.saves` |
| Full guide with a ready-made client | [prompt_ai/README.md](../../backend/app/controllers/api/v1/prompt_ai/README.md) | [mehndi/README.md](../../backend/app/controllers/api/v1/mehndi/README.md) |

Below, `{app}` is `prompt_ai` or `mehndi` and `{items}` is `prompts` or `designs`.

---

## 1. Endpoints at a glance

| Method | Path | New? | Key | What |
|---|---|---|---|---|
| GET | `/{app}/categories?sort=` | `sort` + 3 fields | No | Categories, in admin, popular or trending order |
| GET | `/{app}/{items}?sort=&liked=&device_id=` | 3 params, 2 fields | No | Items, with the existing filters and paging |
| GET | `/{app}/{items}/:id?device_id=` | 2 fields | No | One item |
| POST | `/{app}/events` | **new** | Yes | Several events at once (items and categories) |
| POST | `/{app}/{items}/:id/events` | **new** | Yes | One item event |
| POST | `/{app}/categories/:slug/events` | **new** | Yes | One category open |
| POST | `/{app}/{items}/:id/like` | **new** | Yes | Like |
| DELETE | `/{app}/{items}/:id/like` | **new** | Yes | Remove the like |

**Reading stays public.** Sending (events and likes) needs:

- **`X-App-Key` header:** the app's **Client key** from **Admin → App Login Settings** (the Prompt AI or Mehndi Design row). It isn't a secret (it ships inside the app); it only stops random websites and scripts from writing.
- **`device_id`** (in the JSON body): a random id the app makes **once per install** and keeps, e.g. a UUID in AsyncStorage. Not the advertising id or Android id. The server only stores it hashed (SHA-256 with the server secret). If the app also shows promo banners, use the same id (AsyncStorage key `promo:device`).

Without the key: `401 unknown_app`. Without `device_id`: `422 device_id_missing`.

---

## 2. `GET /{app}/categories`

| Param | Values | Default |
|---|---|---|
| `sort` | `default`, `popular`, `trending` | `default` |

| `sort` | Order |
|---|---|
| `default` | The admin's order (`display_order`, then name), as before |
| `popular` | Highest category score of all time first |
| `trending` | Highest category score over the last 7 days first |

Ties, and categories with a score of 0, keep the admin's order. So while there is little data, `popular` looks the same as `default`, never random.

```json
{
  "categories": [
    {
      "name": "Wedding",
      "slug": "wedding",
      "prompts_count": 34,
      "group": "Love & Wedding",
      "icon_url": "https://ik.imagekit.io/.../wedding.jpg",
      "trending": true
    }
  ]
}
```

| Field | New? | Notes |
|---|---|---|
| `name`, `slug`, `prompts_count` / `designs_count` | no | As before |
| `group` | yes | Section heading set in Admin, e.g. "Love & Wedding". `null` when not set: the app then groups them itself. |
| `icon_url` | yes | Picture set in Admin (uploaded or a link). `null` when not set: the app then uses the newest item's picture. |
| `trending` | yes | `true` for the top 5 categories by 7-day score (and only if their score is above 0), so the app can show a "Trending" badge. Present in every sort. |

Scores themselves are not returned: they are an internal ranking.

---

## 3. `GET /{app}/{items}` and `GET /{app}/{items}/:id`

Existing params: `category`, `query`, `featured`, `page`, `per_page` (default 20, max 50). New:

| Param | Values | Default |
|---|---|---|
| `sort` | `default`, `latest`, `popular`, `trending` (`newest` = `latest`) | `default` |
| `liked` | `true`: only the items this phone liked (needs `device_id`) | all |
| `device_id` | This phone's id; fills in `liked` on each item | none |

| `sort` | Order |
|---|---|
| `default` | Admin's `display_order`, then newest (as before) |
| `latest` | Newest first |
| `popular` | Item score of all time, highest first |
| `trending` | Item score over the last 7 days, highest first, newer activity counting more |

- Every order ends with `id DESC`, so paging is stable (no repeats or gaps between pages).
- `sort` combines with every filter, e.g. `?category=wedding&sort=trending` or `?query=diwali&sort=popular`.
- For `popular` and `trending`, items with a score of 0 come last, in `default` order. So while there is little data, the list still starts with the admin's order.
- An unknown `sort` value is treated as `default` (no error), so old and new apps never break each other.
- **"My favourites":** `?liked=true&device_id=…`. Without `device_id` the list is empty.

Each item gains two fields:

```json
{
  "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64",
  "title": "Retro portrait",
  "...": "existing fields unchanged",
  "stats": { "views": 1520, "copies": 230, "shares": 41, "likes": 310 },
  "liked": true
}
```

- `stats` uses `copies` in Prompt AI and `saves` in Mehndi.
- Counts are people, not taps: one phone adds at most 1 view, 1 copy/save and 1 share per item per day, and 1 like ever.
- `liked` is `true` only when the request had this phone's `device_id` and it liked the item; otherwise `false`.

---

## 4. Events

### Item event types

| `type` | Prompt AI | Mehndi | Weight in the score |
|---|---|---|---|
| `view` | Opened the prompt's page | Opened the design full size | 1 |
| `copy` | Copied the prompt text | — | 5 |
| `save` | — | Saved / downloaded the image | 5 |
| `share` | Used the share sheet | Used the share sheet | 4 |

Plus **`open`** for categories: the user deliberately opened a category (tapped it on the Categories screen or in the category tabs; swiping between categories doesn't count). Weight 1.

Send events every time they happen: the server keeps **one per phone, per item (or category), per type, per day**, and quietly ignores repeats. No other personal data is sent or stored.

### `POST /{app}/events`: several at once (recommended)

For apps that queue events and send them later (works offline; send when the app goes to the background, or when 10 are waiting).

```json
{
  "device_id": "8f0c…",
  "platform": "android",
  "app_version": "1.4.0",
  "events": [
    { "id": "3f2b8c1e-…", "type": "view",  "at": "2026-12-13T09:15:00Z" },
    { "id": "3f2b8c1e-…", "type": "copy",  "at": "2026-12-13T09:15:20Z" },
    { "category": "wedding", "type": "open", "at": "2026-12-13T09:14:02Z" }
  ]
}
```

- Item events use `id` (the item's UUID); category opens use `category` (the slug).
- Up to 50 per request. `at` is when it happened, up to 7 days ago (a wrong phone clock falls back to "now"). `platform` is `android`, `ios` or `web`; `app_version` is optional.
- Reply `202 { "accepted": 2 }`: how many were new. Repeats, unknown or hidden items, and wrong types are skipped quietly, so it can be lower. Clear your queue on any 2xx reply.

### `POST /{app}/{items}/:id/events`: one item event

```json
{ "type": "copy", "device_id": "8f0c…", "platform": "android" }
```

For apps that send right away and don't wait for the answer.

| Status | When |
|---|---|
| `204 No Content` | Recorded (or already counted today) |
| `404 not_found` | No visible item with that id |
| `422 invalid_type` | Missing or unknown `type`, or the other app's type (`save` in Prompt AI, `copy` in Mehndi) |

### `POST /{app}/categories/:slug/events`: one category open

```json
{ "type": "open", "device_id": "8f0c…" }
```

Same replies: `204`, `404` for an unknown or hidden category, `422 invalid_type` if `type` isn't `open`.

---

## 5. Likes

```
POST   /{app}/{items}/:id/like   { "device_id": "8f0c…" }   →  { "liked": true,  "likes": 311 }
DELETE /{app}/{items}/:id/like   { "device_id": "8f0c…" }   →  { "liked": false, "likes": 310 }
```

Liking twice still counts once; removing a like that isn't there does nothing. Show the heart filled straight away and use `likes` from the reply to correct the number. A like is worth 3 in the score.

---

## 6. Limits

Per IP address, per minute: reads **300** (unchanged), event requests **60** (a batch of 50 counts as 1), likes **60**. Over the limit: `429 too_many_requests` with a `Retry-After` header.

Fake counts could only change the order: they can't hide, delete or break anything. The app key, the one-per-phone-per-day rule and the IP limits stop casual inflation.

---

## 7. How scores are counted

### Item score

```
score = views × 1 + likes × 3 + shares × 4 + (copies or saves) × 5
```

- **Popular:** over all time, from the counters on the item.
- **Trending:** over the **last 7 days**, each event worth less the older it is (half after 3 days, a quarter after 6). This lets new items catch up with ones that already have weeks of history.

### Category score

```
category score = opens × 1 + the scores of its visible items
```

Popular uses all-time numbers, trending the last 7 days (same decay).

### Example (trending, simplified without the decay)

| Prompt | Views | Copies | Shares | Likes | Score |
|---|---|---|---|---|---|
| Diwali sparklers couple | 400 | 90 | 20 | 30 | 400 + 450 + 80 + 90 = **1,020** |
| Haldi ceremony splash | 600 | 30 | 5 | 40 | 600 + 150 + 20 + 120 = **890** |
| Taj Mahal sunrise | 150 | 60 | 30 | 10 | 150 + 300 + 120 + 30 = **600** |

The prompts people actually use win over the ones they only look at.

---

## 8. Storage (backend)

| Table / column | What |
|---|---|
| `content_events` | One row per event: item type and id, kind (`view`, `use`, `share`, `open`), day, hashed device id, app, platform, app version. Unique on item + kind + device + day. Shared by both apps. |
| `content_likes` | One row per like: item, hashed device id. Unique on item + device. |
| On `mehndi_designs` and `prompt_ai_prompts` | `views_count`, `uses_count`, `shares_count`, `likes_count` (updated as events arrive), `trending_score` |
| On `mehndi_categories` and `prompt_ai_categories` | `group`, `icon_url` (+ upload file id and provider), `opens_count`, `trending_score` |

- Counters go up in the same request that stores the event, so `stats` is always current. Popular order is computed from the counters.
- `trending_score` is recalculated from the last 7 days **at most once an hour**, the first time someone asks for a trending list (or opens the admin dashboard). No background job is needed. Production has no job worker.
- Deleting an item or category deletes its events and likes.

Code: `app/models/content_event.rb`, `app/models/content_like.rb`, `app/models/concerns/app_item_popularity.rb`, `app/models/concerns/app_category.rb`, `app/controllers/concerns/app_content_stats.rb`. Migrations `20261213000001` and `20261213000002`.

---

## 9. Admin

- **Designs / Prompts lists:** Views, Saves or Copies, Shares, Likes and Trending columns. Click a column title to sort.
- **A design's or prompt's page:** a Popularity panel (totals, popularity score, trending score) and the last 30 days, day by day.
- **Categories:** new **Group** field (suggests groups already used) and **Icon** (upload a JPG, PNG or WebP up to 2 MB, or paste a link). The list shows the icon, group and how often each category was opened; the category page shows its trending score.
- **Dashboard:** "trending this week" top 10 for Mehndi and for Prompt AI.
- **Featured** and **Display order** work as before, so the team can still pin things by hand. They decide the `default` order and break ties in the popular lists.

---

## 10. What the apps change

| Screen | Change |
|---|---|
| Explore / home top | **Popular** row: `?sort=popular&per_page=10`. **Trending** row: `?sort=trending&per_page=10`. **Latest** row: `?sort=latest&per_page=10`. "See all" opens the full list with paging. |
| Category tabs and Categories screen | `GET /categories?sort=trending`: most-used categories first, "Trending" badge where `trending: true`, sections from `group`, `icon_url` when set |
| Item page | `view` event when opened; heart button (like / unlike) with `stats.likes`; optional counts such as "1.2k copies" |
| Copy / save button | `copy` (Prompt AI) or `save` (Mehndi) event |
| Share | `share` event |
| Category tap | `open` event |
| Favourites screen | `?liked=true&device_id=…` |
| Every list and item request | Add `device_id` so `liked` is filled in |

The apps can keep their own personal ordering on top (categories this user opens most come first). The server's popular order applies to everything after those.

None of this needs a new app store build to stay working: old versions ignore the new fields. Sending events and showing the new rows does need an app update. The ready-made clients in the two README guides do the queueing, likes and `shortCount()` (1.5k) for you.

---

## 11. Rollout

1. **Backend:** built and deployed (migrations, endpoints, admin).
2. **Admin:** make sure **Admin → App Login Settings** has active **Prompt AI** and **Mehndi Design** rows; put their Client keys in the apps. Optionally set category groups and icons.
3. **Apps:** send events and likes (data starts collecting), use `sort=latest` for Latest, add the heart and Favourites.
4. **After about 2 weeks of data:** switch the Popular rows and category order to `sort=popular` / `trending`. Before that, the zero-score fallback means they look like the default order anyway.
5. Tune the weights and the 7-day window once real numbers are in (`WEIGHTS`, `TRENDING_DAYS`, `TRENDING_HALF_LIFE_HOURS` in `app_item_popularity.rb`).
