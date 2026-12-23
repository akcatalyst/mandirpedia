# Mehndi Design: API guide

> **Building the app?** Read the step-by-step guide in `docs/apps/MOBILE_APP_INTEGRATION.md` (repo root). Sample import files are in `docs/apps/import_samples/`.

APIs for the **Mehndi Design** app. You add designs in the admin panel, and the app reads them. The app also tells the server when designs are viewed, saved, shared and liked, so lists can be sorted by **Popular** and **Trending** and each design can show its counts.

For both apps at once (scores, rollout, what each screen should do): [docs/apps/POPULARITY_API.md](../../../../../../docs/apps/POPULARITY_API.md).

- **Reading is public:** no login, key or token is needed.
- **Sending views, saves, shares and likes** needs the app's key in an `X-App-Key` header: the **Client key** of the Mehndi Design row in **Admin → App Login Settings**. It isn't a secret (it ships inside the app); it only says which app is asking.

```
Production:        https://mandirpedia.com/api/v1/mehndi
Your computer:     http://localhost:3000/api/v1/mehndi
Android emulator:  http://10.0.2.2:3000/api/v1/mehndi
```

| API | What it does | Key needed |
|---|---|---|
| `GET /categories` | List categories (admin, popular or trending order) | No |
| `GET /designs` | List, search, filter and sort designs; this phone's favourites | No |
| `GET /designs/UUID` | One design | No |
| `POST /events` | Views, saves, shares and category opens, in batches | `X-App-Key` |
| `POST /designs/UUID/events` | One view, save or share | `X-App-Key` |
| `POST /categories/SLUG/events` | One category open | `X-App-Key` |
| `POST /designs/UUID/like` | Like (favourite) a design | `X-App-Key` |
| `DELETE /designs/UUID/like` | Remove the like | `X-App-Key` |

## The device id

The popularity APIs need a `device_id`: a random id the app makes **once per install** and keeps (for example a UUID saved in AsyncStorage). Don't use the advertising id or Android id. The server only stores it hashed. It lets the server:

- count a view, save or share **once per phone, per design, per day** (scrolling back and forth doesn't add up),
- remember which designs this phone liked, so likes can be undone and can't be counted twice.

Send the same `device_id` on `GET` requests too, if you want `liked` to be filled in.

## 1. Categories

```bash
curl "$BASE/categories?sort=trending"
```

| Parameter | Meaning | Default |
|---|---|---|
| `sort` | `default` (the admin's order), `popular` (all time) or `trending` (last 7 days) | `default` |

```json
{
  "categories": [
    {
      "name": "Bridal",
      "slug": "bridal",
      "designs_count": 24,
      "group": "Wedding",
      "icon_url": "https://ik.imagekit.io/your_id/icon.jpg",
      "trending": true
    }
  ]
}
```

- Use `slug` to filter designs.
- `group` is a section heading set in Admin; `null` = group them yourself.
- `icon_url` is a picture set in Admin; `null` = use the newest design's picture.
- `trending` is `true` for the top 5 categories this week: show a "Trending" badge.
- A category's score is how often it was opened plus the scores of its designs. Categories with no score keep the admin's order.

## 2. List designs

```bash
curl "$BASE/designs?category=bridal&sort=trending&device_id=8f0c…&page=1"
```

| Parameter | Meaning | Default |
|---|---|---|
| `category` | Category `slug` | All |
| `query` | Search in title, description and tags | None |
| `featured` | `true` for featured designs only | All |
| `sort` | `default`, `latest`, `popular` or `trending` (see below) | `default` |
| `liked` | `true` for the designs this phone liked (needs `device_id`) | All |
| `device_id` | This phone's id; fills in `liked` | None |
| `page` | Page number | 1 |
| `per_page` | How many per page, up to 50 | 20 |

**Sorting:**

| `sort` | Order |
|---|---|
| `default` | The admin's **Display order** (lowest first), then newest. Use it for the home screen you arrange yourself. |
| `latest` | Newest first (`newest` works too). |
| `popular` | Most popular of all time. Score = views × 1 + likes × 3 + shares × 4 + saves × 5. |
| `trending` | Most popular in the **last 7 days**, where newer activity counts more (it halves every 3 days). New designs can reach the top quickly. Updated at most once an hour. |

A saved design counts most: it means someone actually used it. A view only means they were curious.

In `popular` and `trending`, designs with no score yet come last, in the admin's order. So until there is data, these lists look like `default`. Every order ends with the id, so paging never repeats or skips. An unknown `sort` is treated as `default`.

```json
{
  "designs": [
    {
      "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64",
      "title": "Full hand bridal",
      "description": null,
      "image_url": "https://ik.imagekit.io/your_id/mehndi_designs/5c1e.jpg",
      "thumbnail_url": "https://ik.imagekit.io/your_id/mehndi_designs/5c1e.jpg?tr=w-400",
      "category": { "name": "Bridal", "slug": "bridal" },
      "tags": ["bridal", "full hand"],
      "featured": true,
      "created_at": "2026-12-11T10:30:00.000Z",
      "stats": { "views": 1520, "saves": 230, "shares": 41, "likes": 310 },
      "liked": true
    }
  ],
  "page": 1,
  "per_page": 20,
  "total": 24,
  "has_more": true
}
```

- `id` is a UUID (text, not a number).
- Keep asking for the next `page` while `has_more` is `true`.
- `description` and `category` can be `null`.
- `stats` counts people, not taps: one phone adds at most 1 view, 1 save and 1 share per design per day.
- `liked` is `true` only when you sent this phone's `device_id` and it liked the design. Without `device_id` it is always `false`.
- **"My favourites" screen:** `GET /designs?liked=true&device_id=…`. They come in the admin's order; add `sort=` to change it.

## 3. One design

```bash
curl "$BASE/designs/3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64?device_id=8f0c…"
```

Returns `{ "design": { ... } }` with the same fields as above.

## 3b. AR try-on

Every design also has `try_on`: `null` when it can't be tried on, otherwise:

```json
"try_on": {
  "overlay_url": "https://ik.imagekit.io/your_id/mehndi_overlays/7d1f.png",
  "placement": "full_palm",
  "body_part": "hand",
  "meta": { "scale": 1.1, "offset_x": 0, "offset_y": -0.05, "rotation": 0 }
}
```

- `overlay_url` is a **transparent** PNG or WebP of just the design (the admin refuses images without transparency). Lay it over the camera picture. Keep using `image_url` / `thumbnail_url` everywhere else.
- `placement`: `full_palm`, `half_palm`, `back_hand`, `wrist`, `finger`, `bridal_full` (hand tracking) or `foot_top`, `ankle`, `toe` (foot tracking). `body_part` says which.
- `meta` is optional admin fine-tuning; any key can be missing. `scale` 1 = fits the hand or foot; offsets are a share of its size; `rotation` is in degrees.
- Filters on `GET /designs`: `try_on=true` (only designs with try-on), `body_part=hand|foot`, `placement=full_palm`. Unknown values are ignored.
- Older apps ignore `try_on`; nothing else changed.

## 4. Views, saves, shares and category opens

Send what people did, in batches (the ready-made client below does this for you). It works offline: keep a queue and send it when the app goes to the background, or when 10 are waiting.

```bash
curl -X POST "$BASE/events" \
  -H "X-App-Key: YOUR_CLIENT_KEY" -H "Content-Type: application/json" \
  -d '{
    "device_id": "8f0c…",
    "platform": "android",
    "app_version": "1.4.0",
    "events": [
      { "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64", "type": "view",  "at": "2026-12-13T09:15:00Z" },
      { "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64", "type": "save",  "at": "2026-12-13T09:15:20Z" },
      { "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64", "type": "share", "at": "2026-12-13T09:16:02Z" },
      { "category": "bridal", "type": "open", "at": "2026-12-13T09:14:40Z" }
    ]
  }'
```

```json
{ "accepted": 4 }
```

| `type` | Send it when |
|---|---|
| `view` | The design is opened full size (not when it scrolls past in a list) |
| `save` | The image is downloaded or saved to the gallery |
| `share` | The share sheet is used (WhatsApp, Instagram, …) |
| `open` | A category is opened on purpose (tapped on the Categories screen or in the tabs; swiping between them doesn't count). Send `category` (the slug) instead of `id`. |

- Up to 50 events per request. `at` is when it happened; it can be up to 7 days old.
- `platform` is `android`, `ios` or `web`; `app_version` is optional.
- `accepted` is how many were new. Repeats from the same phone on the same day, unknown or hidden designs, and unknown types are skipped quietly, so it can be lower than what you sent. That's not an error: clear your queue on any 2xx reply.

**One at a time instead** (if you don't queue): the same `device_id`, `platform` and `app_version`, plus `type`:

```bash
curl -X POST "$BASE/designs/3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64/events" \
  -H "X-App-Key: YOUR_CLIENT_KEY" -H "Content-Type: application/json" \
  -d '{ "type": "save", "device_id": "8f0c…", "platform": "android" }'

curl -X POST "$BASE/categories/bridal/events" \
  -H "X-App-Key: YOUR_CLIENT_KEY" -H "Content-Type: application/json" \
  -d '{ "type": "open", "device_id": "8f0c…", "platform": "android" }'
```

Both reply `204` (no body), also when it was already counted today. `404` if the design or category doesn't exist or is hidden; `422 invalid_type` for a wrong `type`.

## 5. Likes (favourites)

```bash
# Like
curl -X POST "$BASE/designs/3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64/like" \
  -H "X-App-Key: YOUR_CLIENT_KEY" -H "Content-Type: application/json" \
  -d '{ "device_id": "8f0c…" }'

# Remove the like
curl -X DELETE "$BASE/designs/3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64/like" \
  -H "X-App-Key: YOUR_CLIENT_KEY" -H "Content-Type: application/json" \
  -d '{ "device_id": "8f0c…" }'
```

```json
{ "liked": true, "likes": 311 }
```

Liking twice is fine: it still counts once. Show the heart as filled straight away and use `likes` from the reply to correct the number.

## 6. Show an image

Use `thumbnail_url` (400 pixels wide) in lists and `image_url` when the image is opened. Thumbnails load faster and save your free ImageKit bandwidth.

```tsx
<Image source={{ uri: design.thumbnail_url }} style={{ width: 160, height: 200 }} />
```

**Showing counts:** use a short form such as `1.5k`. The client below has `shortCount()`. Small numbers can look empty; you may want to show counts only once they reach, say, 10.

## 7. Errors

If a design doesn't exist or is hidden, you get status 404:

```json
{ "error": { "code": "not_found", "message": "Not found." } }
```

| Status | `code` | Why |
|---|---|---|
| 401 | `unknown_app` | `X-App-Key` missing or wrong (events and likes only) |
| 422 | `device_id_missing` | No `device_id` in an events or like request |
| 422 | `invalid_type` | Wrong `type` in a one-at-a-time event |
| 429 | `too_many_requests` | Too many requests; try again in a few minutes |

**Limits for each IP address, per minute:** 300 reads per type of list, 60 event batches, 60 likes. Testing on your own computer through `localhost` isn't limited.

## 8. Ready-made client

Copy into your app as `mehndiApi.ts`. It needs `@react-native-async-storage/async-storage` (`npx expo install @react-native-async-storage/async-storage`).

```ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppState, Platform } from "react-native";

const BASE_URL = "https://mandirpedia.com/api/v1/mehndi";
const APP_KEY = "PUT_THE_CLIENT_KEY_HERE"; // Admin → App Login Settings → Mehndi Design (not a secret)
const VERSION = "1.0.0"; // or Application.nativeApplicationVersion from expo-application

export type Category = {
  name: string; slug: string; designs_count: number;
  group: string | null; icon_url: string | null; trending: boolean;
};
export type Sort = "default" | "latest" | "popular" | "trending";

export type Design = {
  id: string; // UUID
  title: string;
  description: string | null;
  image_url: string;
  thumbnail_url: string;
  category: { name: string; slug: string } | null;
  tags: string[];
  featured: boolean;
  created_at: string;
  stats: { views: number; saves: number; shares: number; likes: number };
  liked: boolean;
  try_on: TryOn | null; // see "AR try-on"
};

export type TryOn = {
  overlay_url: string;
  placement: "full_palm" | "half_palm" | "back_hand" | "wrist" | "finger" | "bridal_full" | "foot_top" | "ankle" | "toe";
  body_part: "hand" | "foot";
  meta: { scale?: number; offset_x?: number; offset_y?: number; rotation?: number };
};

export type DesignPage = { designs: Design[]; page: number; per_page: number; total: number; has_more: boolean };

// ---------------------------------------------------------------- device id

/** A random id made once per install. Same storage key as the promo banner client, so both share it. */
export async function deviceId(): Promise<string> {
  let id = await AsyncStorage.getItem("promo:device");
  if (!id) {
    const part = () => Math.random().toString(36).slice(2, 10);
    id = `${Date.now().toString(36)}-${part()}${part()}${part()}`;
    await AsyncStorage.setItem("promo:device", id);
  }
  return id;
}

// ---------------------------------------------------------------- reading

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(BASE_URL + path, {
    ...init,
    headers: { Accept: "application/json", "Content-Type": "application/json", "X-App-Key": APP_KEY, ...init.headers },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error?.message ?? "Something went wrong. Please try again.");
  return data as T;
}

const query = (opts: Record<string, unknown>) => {
  const params = Object.entries(opts)
    .filter(([, value]) => value !== undefined && value !== "" && value !== false)
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
    .join("&");
  return params ? `?${params}` : "";
};

export const getCategories = async (sort?: "default" | "popular" | "trending") =>
  (await request<{ categories: Category[] }>(`/categories${query({ sort })}`)).categories;

export async function getDesigns(
  opts: { category?: string; query?: string; featured?: boolean; sort?: Sort; liked?: boolean; page?: number; per_page?: number } = {}
) {
  return request<DesignPage>(`/designs${query({ ...opts, device_id: await deviceId() })}`);
}

/** This phone's liked designs. */
export const getFavourites = (page = 1) => getDesigns({ liked: true, page });

export async function getDesign(id: string) {
  return (await request<{ design: Design }>(`/designs/${id}${query({ device_id: await deviceId() })}`)).design;
}

// ---------------------------------------------------------------- likes

/** Returns the new like count. */
export async function setLiked(id: string, liked: boolean): Promise<number> {
  const body = JSON.stringify({ device_id: await deviceId() });
  const res = await request<{ liked: boolean; likes: number }>(`/designs/${id}/like`, { method: liked ? "POST" : "DELETE", body });
  return res.likes;
}

// ---------------------------------------------------------------- views, saves, shares

type Event = { id?: string; category?: string; type: "view" | "save" | "share" | "open"; at: string };
const QUEUE = "mehndi:events";
let sending = false;

async function track(target: { id: string } | { category: string }, type: Event["type"]) {
  try {
    const list: Event[] = JSON.parse((await AsyncStorage.getItem(QUEUE)) ?? "[]");
    list.push({ ...target, type, at: new Date().toISOString() });
    await AsyncStorage.setItem(QUEUE, JSON.stringify(list.slice(-500)));
    if (list.length >= 10) sendEvents();
  } catch {
    // counting must never break the app
  }
}

/** Call when a design is opened full size. */
export const trackView = (id: string) => track({ id }, "view");
/** Call after the image is saved / downloaded. */
export const trackSave = (id: string) => track({ id }, "save");
/** Call when the share sheet is opened for a design. */
export const trackShare = (id: string) => track({ id }, "share");
/** Call when a category is tapped (not when swiping between them). */
export const trackCategoryOpen = (slug: string) => track({ category: slug }, "open");

/** Sends what's waiting. Safe to call any time; called for you when the app goes to the background. */
export async function sendEvents() {
  if (sending) return;
  sending = true;
  try {
    const list: Event[] = JSON.parse((await AsyncStorage.getItem(QUEUE)) ?? "[]");
    if (!list.length) return;
    const batch = list.slice(0, 50);
    await request("/events", {
      method: "POST",
      body: JSON.stringify({ device_id: await deviceId(), platform: Platform.OS, app_version: VERSION, events: batch }),
    });
    const now: Event[] = JSON.parse((await AsyncStorage.getItem(QUEUE)) ?? "[]");
    await AsyncStorage.setItem(QUEUE, JSON.stringify(now.slice(batch.length)));
  } catch {
    // offline: try again later
  } finally {
    sending = false;
  }
}

AppState.addEventListener("change", (state) => { if (state === "background") sendEvents(); });

/** 950 → "950", 1520 → "1.5k", 2300000 → "2.3M" */
export function shortCount(n: number): string {
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, "")}k`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
}
```

**Using it:**

```tsx
// Home tabs
const trending = await getDesigns({ sort: "trending" });
const popular = await getDesigns({ sort: "popular", category: "bridal" });
const latest = await getDesigns({ sort: "latest" });
const favourites = await getFavourites();
const categories = await getCategories("trending"); // badge: c.trending, sections: c.group, picture: c.icon_url

// Category tapped
trackCategoryOpen(category.slug);

// Design screen
useEffect(() => { trackView(design.id); }, [design.id]);

const [liked, setLikedState] = useState(design.liked);
const [likes, setLikes] = useState(design.stats.likes);
const toggleLike = async () => {
  const next = !liked;
  setLikedState(next);                       // update straight away
  setLikes((n) => n + (next ? 1 : -1));
  try { setLikes(await setLiked(design.id, next)); } catch { setLikedState(!next); setLikes(design.stats.likes); }
};

// After saving to the gallery / when opening the share sheet
trackSave(design.id);
trackShare(design.id);

<Text>❤️ {shortCount(likes)}  ·  ⬇️ {shortCount(design.stats.saves)}</Text>
```

## 9. Adding designs (admin panel)

1. **Admin → Mehndi Design → Categories:** add categories, such as Bridal.
2. **Admin → Mehndi Design → Designs:** fill in the details and upload a JPG, PNG or WebP image up to 5 MB, or paste an image link.
3. Tick **Published**. It stays hidden from the app until you do.

**Adding many at once:** click **Import from Excel** on the list page. A ready-made example is in `docs/apps/import_samples/` (repo root). Download the template, fill it in, and upload it with a ZIP of your images. To edit many at once, use **Export to Excel**, change the file and import it again.

Hiding a category also hides everything in it.

**Seeing what's popular:**

- **Designs list:** Views, Saves, Shares, Likes and Trending columns. Click a column title to sort by it.
- **A design's page:** its totals and score, and the last 30 days day by day.
- **Categories:** an optional **Group** (section heading) and **Icon** (upload or link), and how often each was opened.
- **Dashboard:** the top 10 designs trending this week.

**Featured** and **Display order** still work as before, so you can pin designs by hand on top of the popular lists.

## 10. Server setup

- Run `bin/rails db:migrate` (the Docker start script does this for you).
- **Images are stored on ImageKit, not on our server.** Set `IMAGEKIT_PRIVATE_KEY` to the private key from ImageKit (Developer options → API keys). It needs Media management "Read and write" permission. Without it, image links still work but uploads don't.
- **App key:** make sure **Admin → App Login Settings** has an active **Mehndi Design** row; its Client key goes in the app.
- To use another provider later, follow the steps at the top of `app/services/image_storage.rb`.
- Websites on other domains also need adding in `config/initializers/cors.rb`. Mobile apps don't. Websites can read, but can't send events or likes.

## 11. Code map

| What | Where (inside `backend/`) |
|---|---|
| APIs | `app/controllers/api/v1/mehndi/` |
| Models | `app/models/mehndi/` |
| Admin pages | `app/admin/mehndi/` |
| Tables | `mehndi_categories`, `mehndi_designs` |
| Popularity: events, likes, scores | `app/models/content_event.rb`, `app/models/content_like.rb`, `app/models/concerns/app_item_popularity.rb`, `app/controllers/concerns/app_content_stats.rb` (tables `content_events`, `content_likes`) |
| Image storage | `app/services/image_storage.rb` |
| Excel import | `app/services/content_excel/` |
| Code shared with the other app | `app/models/concerns/app_item.rb`, `app/models/concerns/app_category.rb`, `app/controllers/concerns/app_content_api.rb` |
