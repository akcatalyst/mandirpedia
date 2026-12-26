# Using the backend in the Mehndi Design and Prompt AI apps

> **Update (December 2026):** share links now point to each item's own web page, and there is a feedback API. See [APP_UPDATES_DEC_2026.md](APP_UPDATES_DEC_2026.md).
>
> **New: Popular, Trending, Latest, counts and likes** for both apps. See [POPULARITY_API.md](POPULARITY_API.md) and the ready-made clients in the two README guides below.

A step-by-step guide to showing Mehndi designs and AI prompts in a mobile app (Expo / React Native with TypeScript), with optional login.

Full details of each API:

- Mehndi Design: `backend/app/controllers/api/v1/mehndi/README.md`
- Prompt AI: `backend/app/controllers/api/v1/prompt_ai/README.md`
- Popular / Trending / Latest, counts, likes and events (both apps): `docs/apps/POPULARITY_API.md`
- Login (email or WhatsApp code): `backend/app/controllers/api/v1/app_shared_login/README.md`

---

## 1. All the APIs

Base address: `https://mandirpedia.com/api/v1` (`https://akcatalyst.com/api/v1` works the same).

### Mehndi Design app

| API | What it returns | Login needed |
|---|---|---|
| `GET /mehndi/categories` | Categories with design counts, group, icon and trending badge; `?sort=popular` / `trending` | No |
| `GET /mehndi/designs` | Designs, 20 at a time (filter, search, pages) | No |
| `GET /mehndi/designs/{id}` | One design | No |
| `POST /mehndi/events` | Views, saves, shares and category opens, several at once | `X-App-Key` |
| `POST /mehndi/designs/{id}/events` | One view, save or share | `X-App-Key` |
| `POST /mehndi/categories/{slug}/events` | One category open | `X-App-Key` |
| `POST` / `DELETE /mehndi/designs/{id}/like` | Like / remove the like | `X-App-Key` |

### Prompt AI app

| API | What it returns | Login needed |
|---|---|---|
| `GET /prompt_ai/categories` | Categories with prompt counts, group, icon and trending badge; `?sort=popular` / `trending` | No |
| `GET /prompt_ai/prompts` | Prompts, 20 at a time (filter, search, pages) | No |
| `GET /prompt_ai/prompts/{id}` | One prompt | No |
| `POST /prompt_ai/events` | Views, copies, shares and category opens, several at once | `X-App-Key` |
| `POST /prompt_ai/prompts/{id}/events` | One view, copy or share | `X-App-Key` |
| `POST /prompt_ai/categories/{slug}/events` | One category open | `X-App-Key` |
| `POST` / `DELETE /prompt_ai/prompts/{id}/like` | Like / remove the like | `X-App-Key` |

### Wallpapers (any app)

Still and live wallpapers, chosen per app in the admin panel. Unlike the two above, **every** call needs `X-App-Key`. Guide: `backend/app/controllers/api/v1/wallpapers/WALLPAPER.md`.

### Login (both apps, optional)

| API | What it does |
|---|---|
| `GET /app_shared_login/options` | Which login buttons to show (email, WhatsApp) |
| `POST /app_shared_login/otp/request` | Sends a 6-digit code |
| `POST /app_shared_login/otp/verify` | Checks the code and returns a token |
| `GET / PATCH / DELETE /app_shared_login/me` | Profile, change name, delete account |
| `DELETE /app_shared_login/logout` | Log out on all devices |

Every login API, and the events and likes APIs, need the header `X-App-Key`. Each app has its own key: **Admin → App Login Settings**. The key isn't secret; it only says which app is calling.

### List filters

| Parameter | Example | Meaning |
|---|---|---|
| `category` | `?category=bridal` | Category `slug` from the categories API |
| `query` | `?query=arabic` | Search in title, description, tags (and prompt text) |
| `featured` | `?featured=true` | Featured items only |
| `page` | `?page=2` | Page number, starts at 1 |
| `per_page` | `?per_page=30` | Items per page, 1 to 50 (default 20) |
| `sort` | `?sort=trending` | `default` (admin's order), `latest`, `popular` or `trending` |
| `liked` | `?liked=true&device_id=…` | Only the items this phone liked |
| `device_id` | `?device_id=8f0c…` | This phone's random id: fills in `liked` |

They can be combined: `/mehndi/designs?category=bridal&featured=true&page=1`.

---

## 2. Rate limits

Limits count requests **per IP address**. Many phones on the same mobile network can share one IP, so the limits are generous.

| API | Limit per IP address |
|---|---|
| Each Mehndi and Prompt AI API (categories, list, one item) | 300 a minute |
| Mehndi / Prompt AI events | 60 requests a minute (up to 50 events each) |
| Mehndi / Prompt AI likes | 60 a minute |
| Wallpapers | The same three limits as Mehndi and Prompt AI |
| Each login API | 120 a minute |
| `POST /app_shared_login/otp/verify` | 30 in 10 minutes |
| `POST /app_shared_login/otp/request` | 5 an hour per email or phone, 20 an hour per IP, one resend per 60 seconds |

Over the limit, the API answers with status **429**, a `Retry-After` header (seconds to wait) and:

```json
{ "error": { "code": "too_many_requests", "message": "Too many requests. Please try again in a few minutes." } }
```

**To stay well under the limits:**

- Load categories once when the app opens and keep them in memory.
- Load the next page only when the user scrolls near the end, and never twice at once.
- Wait until the user stops typing for about 400 ms before searching.
- Don't refresh on a timer. Refresh on pull-to-refresh or when the app opens.

---

## 3. What a design and a prompt look like

```json
{
  "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64",
  "title": "Bridal Full Hand",
  "description": "Detailed bridal design covering the full hand.",
  "image_url": "https://ik.imagekit.io/akcatalyst/mehndi_designs/5c1e....png",
  "thumbnail_url": "https://ik.imagekit.io/akcatalyst/mehndi_designs/5c1e....png?tr=w-400",
  "category": { "name": "Bridal", "slug": "bridal" },
  "tags": ["bridal", "full hand", "wedding"],
  "featured": true,
  "created_at": "2026-12-12T10:30:00.000Z",
  "stats": { "views": 1520, "saves": 230, "shares": 41, "likes": 310 },
  "liked": false
}
```

A prompt has the same fields plus:

```json
{
  "prompt": "Turn my photo into a royal Indian king or queen portrait...",
  "ai_tool": "ChatGPT"
}
```

- `id` is text (a UUID), not a number.
- `description`, `category` and `ai_tool` can be `null`.
- `stats` has `saves` in Mehndi and `copies` in Prompt AI. `liked` is filled in only when you send `device_id`. See [POPULARITY_API.md](POPULARITY_API.md).
- A list response also has `page`, `per_page`, `total` and `has_more`.
- Only **published** items in **active** categories appear. Everything else answers 404.

---

## 4. Set up the app

```bash
npx expo install expo-image expo-clipboard expo-secure-store
```

- `expo-image` shows images and caches them on the phone.
- `expo-clipboard` is for the Prompt AI "Copy prompt" button.
- `expo-secure-store` is only needed if you add login.

Put the address in one place, `src/api/config.ts`:

```ts
export const API_BASE = "https://mandirpedia.com/api/v1";

// While testing against your computer:
// Android emulator: "http://10.0.2.2:3000/api/v1"
// iOS simulator:    "http://localhost:3000/api/v1"
// Real phone:       "http://YOUR-COMPUTER-IP:3000/api/v1"
```

---

## 5. Shared request helper

`src/api/http.ts`, used by both apps. It adds a timeout, turns errors into a friendly message, and waits once if the server says "too many requests".

```ts
import { API_BASE } from "./config";

export class ApiError extends Error {
  constructor(message: string, public status: number, public code: string) {
    super(message);
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function apiGet<T>(path: string, attempt = 1): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);

  let res: Response;
  try {
    res = await fetch(API_BASE + path, { headers: { Accept: "application/json" }, signal: controller.signal });
  } catch {
    throw new ApiError("No internet connection. Please try again.", 0, "network");
  } finally {
    clearTimeout(timer);
  }

  // Too many requests: wait as long as the server asks (up to 10 s), then try once more.
  if (res.status === 429 && attempt === 1) {
    const wait = Number(res.headers.get("Retry-After") ?? 5);
    if (wait <= 10) {
      await sleep(wait * 1000);
      return apiGet<T>(path, 2);
    }
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    throw new ApiError(
      data?.error?.message ?? "Something went wrong. Please try again.",
      res.status,
      data?.error?.code ?? "server_error"
    );
  }
  return data as T;
}

export function query(params: Record<string, string | number | boolean | undefined>) {
  const parts = Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`);
  return parts.length ? `?${parts.join("&")}` : "";
}

export type Page = { page: number; per_page: number; total: number; has_more: boolean };
export type Filters = { category?: string; query?: string; featured?: boolean; page?: number; per_page?: number };
```

---

## 6. API files

### Mehndi Design app: `src/api/mehndi.ts`

```ts
import { apiGet, query, Filters, Page } from "./http";

export type MehndiCategory = { name: string; slug: string; designs_count: number };

export type Design = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  thumbnail_url: string;
  category: { name: string; slug: string } | null;
  tags: string[];
  featured: boolean;
  created_at: string;
};

export const getCategories = async () =>
  (await apiGet<{ categories: MehndiCategory[] }>("/mehndi/categories")).categories;

export const getDesigns = (filters: Filters = {}) =>
  apiGet<Page & { designs: Design[] }>(`/mehndi/designs${query(filters)}`);

export const getDesign = async (id: string) =>
  (await apiGet<{ design: Design }>(`/mehndi/designs/${encodeURIComponent(id)}`)).design;
```

### Prompt AI app: `src/api/prompts.ts`

```ts
import { apiGet, query, Filters, Page } from "./http";

export type PromptCategory = { name: string; slug: string; prompts_count: number };

export type Prompt = {
  id: string;
  title: string;
  description: string | null;
  prompt: string;
  ai_tool: string | null;
  image_url: string;
  thumbnail_url: string;
  category: { name: string; slug: string } | null;
  tags: string[];
  featured: boolean;
  created_at: string;
};

export const getCategories = async () =>
  (await apiGet<{ categories: PromptCategory[] }>("/prompt_ai/categories")).categories;

export const getPrompts = (filters: Filters = {}) =>
  apiGet<Page & { prompts: Prompt[] }>(`/prompt_ai/prompts${query(filters)}`);

export const getPrompt = async (id: string) =>
  (await apiGet<{ prompt: Prompt }>(`/prompt_ai/prompts/${encodeURIComponent(id)}`)).prompt;
```

---

## 7. A list that loads more as you scroll

One hook works for both apps. It loads page 1, then the next page near the end of the list, and never loads two pages at once.

`src/hooks/usePagedList.ts`:

```ts
import { useCallback, useEffect, useRef, useState } from "react";
import { Filters } from "../api/http";

type Loader<T> = (filters: Filters) => Promise<{ has_more: boolean } & Record<string, unknown>>;

export function usePagedList<T>(load: Loader<T>, key: "designs" | "prompts", filters: Omit<Filters, "page">) {
  const [items, setItems] = useState<T[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const page = useRef(0);
  const hasMore = useRef(true);
  const busy = useRef(false);
  const filtersKey = JSON.stringify(filters);

  const loadPage = useCallback(async (reset: boolean) => {
    if (busy.current || (!reset && !hasMore.current)) return;
    busy.current = true;
    setLoading(true);
    setError(null);
    try {
      const next = reset ? 1 : page.current + 1;
      const res = await load({ ...filters, page: next });
      const newItems = res[key] as T[];
      setItems((old) => (reset ? newItems : [...old, ...newItems]));
      page.current = next;
      hasMore.current = res.has_more;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      busy.current = false;
      setLoading(false);
      setRefreshing(false);
    }
  }, [filtersKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // New filters (category, search): start again from page 1.
  useEffect(() => {
    hasMore.current = true;
    setItems([]);
    loadPage(true);
  }, [loadPage]);

  return {
    items,
    error,
    loading,
    refreshing,
    loadMore: () => loadPage(false),
    refresh: () => { setRefreshing(true); hasMore.current = true; loadPage(true); },
  };
}
```

---

## 8. Mehndi Design screens

### Design list with category chips and search

```tsx
import { useEffect, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { getCategories, getDesigns, Design, MehndiCategory } from "../api/mehndi";
import { usePagedList } from "../hooks/usePagedList";

export function DesignListScreen({ navigation }: any) {
  const [categories, setCategories] = useState<MehndiCategory[]>([]);
  const [category, setCategory] = useState<string | undefined>();
  const [typed, setTyped] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => { getCategories().then(setCategories).catch(() => {}); }, []);

  // Search 400 ms after the user stops typing.
  useEffect(() => {
    const t = setTimeout(() => setSearch(typed.trim()), 400);
    return () => clearTimeout(t);
  }, [typed]);

  const list = usePagedList<Design>(getDesigns, "designs", { category, query: search || undefined });

  return (
    <View style={{ flex: 1 }}>
      <TextInput placeholder="Search designs" value={typed} onChangeText={setTyped}
        style={{ margin: 12, padding: 10, borderRadius: 10, backgroundColor: "#f2f2f2" }} />

      <FlatList horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }}
        data={[{ name: "All", slug: "", designs_count: 0 }, ...categories]}
        keyExtractor={(c) => c.slug || "all"}
        renderItem={({ item: c }) => (
          <Pressable onPress={() => setCategory(c.slug || undefined)}
            style={{ paddingHorizontal: 14, paddingVertical: 8, marginLeft: 8, borderRadius: 20,
                     backgroundColor: (category ?? "") === c.slug ? "#7a3014" : "#eee" }}>
            <Text style={{ color: (category ?? "") === c.slug ? "#fff" : "#333" }}>{c.name}</Text>
          </Pressable>
        )} />

      <FlatList
        data={list.items}
        keyExtractor={(d) => d.id}
        numColumns={2}
        contentContainerStyle={{ padding: 6 }}
        onEndReached={list.loadMore}
        onEndReachedThreshold={0.5}
        refreshing={list.refreshing}
        onRefresh={list.refresh}
        renderItem={({ item }) => (
          <Pressable style={{ flex: 1 / 2, padding: 6 }} onPress={() => navigation.navigate("Design", { id: item.id })}>
            <Image source={{ uri: item.thumbnail_url }} style={{ width: "100%", aspectRatio: 0.8, borderRadius: 12 }}
              contentFit="cover" transition={200} cachePolicy="memory-disk" />
            <Text numberOfLines={1} style={{ marginTop: 6 }}>{item.title}</Text>
          </Pressable>
        )}
        ListFooterComponent={list.loading ? <ActivityIndicator style={{ margin: 16 }} /> : null}
        ListEmptyComponent={!list.loading ? (
          <Text style={{ textAlign: "center", margin: 24 }}>{list.error ?? "No designs found."}</Text>
        ) : null}
      />
    </View>
  );
}
```

### One design

```tsx
import { useEffect, useState } from "react";
import { ScrollView, Share, Text, Pressable } from "react-native";
import { designUrl } from "@/lib/webLinks"; // see APP_UPDATES_DEC_2026.md
import { Image } from "expo-image";
import { getDesign, Design } from "../api/mehndi";

export function DesignScreen({ route }: any) {
  const [design, setDesign] = useState<Design | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { getDesign(route.params.id).then(setDesign).catch((e) => setError(e.message)); }, [route.params.id]);

  if (error) return <Text style={{ margin: 24 }}>{error}</Text>;
  if (!design) return null;

  return (
    <ScrollView>
      {/* Full size image here; the list used the small thumbnail. */}
      <Image source={{ uri: design.image_url }} placeholder={{ uri: design.thumbnail_url }}
        style={{ width: "100%", aspectRatio: 0.8 }} contentFit="contain" cachePolicy="memory-disk" />
      <Text style={{ fontSize: 22, fontWeight: "600", margin: 16 }}>{design.title}</Text>
      {design.description ? <Text style={{ marginHorizontal: 16 }}>{design.description}</Text> : null}
      <Pressable style={{ margin: 16 }} onPress={() => Share.share({ message: `${design.title}\n${designUrl(design)}` })}>
        <Text style={{ color: "#7a3014", fontWeight: "600" }}>Share</Text>
      </Pressable>
    </ScrollView>
  );
}
```

A "Featured" row on the home screen: `getDesigns({ featured: true, per_page: 10 })`.

---

## 9. Prompt AI screens

The list screen is the same as the Mehndi one: use `getPrompts`, `"prompts"` and `Prompt`.

### One prompt, with Copy and Open buttons

```tsx
import { useEffect, useState } from "react";
import { Alert, Linking, Pressable, ScrollView, Text } from "react-native";
import { Image } from "expo-image";
import * as Clipboard from "expo-clipboard";
import { getPrompt, Prompt } from "../api/prompts";

const TOOL_LINKS: Record<string, string> = {
  ChatGPT: "https://chatgpt.com/",
  Gemini: "https://gemini.google.com/",
};

export function PromptScreen({ route }: any) {
  const [item, setItem] = useState<Prompt | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { getPrompt(route.params.id).then(setItem).catch((e) => setError(e.message)); }, [route.params.id]);

  if (error) return <Text style={{ margin: 24 }}>{error}</Text>;
  if (!item) return null;

  const copy = async () => {
    await Clipboard.setStringAsync(item.prompt);
    Alert.alert("Copied", "Paste it into your AI app together with your photo.");
  };
  const link = item.ai_tool ? TOOL_LINKS[item.ai_tool] : undefined;

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Image source={{ uri: item.image_url }} placeholder={{ uri: item.thumbnail_url }}
        style={{ width: "100%", aspectRatio: 0.8, borderRadius: 12 }} contentFit="cover" cachePolicy="memory-disk" />
      <Text style={{ fontSize: 22, fontWeight: "600", marginTop: 16 }}>{item.title}</Text>
      {item.ai_tool ? <Text style={{ color: "#666" }}>Works with {item.ai_tool}</Text> : null}
      <Text selectable style={{ marginTop: 12, padding: 12, borderRadius: 10, backgroundColor: "#f4f4f8" }}>{item.prompt}</Text>
      <Pressable onPress={copy} style={{ marginTop: 16, padding: 14, borderRadius: 10, backgroundColor: "#3a0ca3" }}>
        <Text style={{ color: "#fff", textAlign: "center", fontWeight: "600" }}>Copy prompt</Text>
      </Pressable>
      {link ? (
        <Pressable onPress={() => Linking.openURL(link)} style={{ marginTop: 10, padding: 14 }}>
          <Text style={{ textAlign: "center", color: "#3a0ca3" }}>Open {item.ai_tool}</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}
```

---

## 10. Images

- Images are served by ImageKit, not by our server. They load fast everywhere and don't count towards the API limits.
- Use `thumbnail_url` (400 pixels wide) in lists and grids, and `image_url` on the detail screen. This keeps the app fast and the free ImageKit plan (20 GB of downloads a month) lasting longer.
- `cachePolicy="memory-disk"` in `expo-image` keeps images on the phone, so scrolling back doesn't download them again.
- A different size for one screen: add `?tr=w-600` to `image_url` (or `&tr=w-600` if it already has a `?`).

---

## 11. Adding login (optional)

The designs and prompts APIs don't need login. Add login only when the app needs a user, for example for favourites or a profile.

1. In **Admin → App Login Settings**, open the app (Mehndi Design or Prompt AI) and switch on email and/or WhatsApp login. Copy its **X-App-Key**.
2. Copy the ready-made client from the login guide (`backend/app/controllers/api/v1/app_shared_login/README.md`, section 4) into the app as `sharedLogin.ts`.
3. Use the app's key:

```ts
export const login = createSharedLogin({
  baseUrl: "https://mandirpedia.com/api/v1/app_shared_login",
  appKey: "PASTE-THIS-APP'S-X-APP-KEY",
});
```

4. Login screen: call `login.options()` to know which buttons to show, `requestCode(method, emailOrPhone)` to send the code, then `verifyCode(...)`. Save the token with `expo-secure-store`.
5. On app start, call `login.me(token)`. If it fails with `needsLogin`, delete the token and show the login screen.

One person has one account across all our apps, but must log in to each app separately. You can block a user in one app from **Admin → App Users**.

**Server setup for login codes:**

- **Email codes:** add `SMTP_USERNAME`, `SMTP_PASSWORD` and `MAIL_FROM` (Brevo, free 300 emails a day) to `.kamal/secrets` and to `env.secret` in `config/deploy.yml`, then deploy.
- **WhatsApp codes:** do the same with `AISENSY_API_KEY` and `AISENSY_CAMPAIGN_NAME`.

Until then, a code request answers `delivery_failed`.

---

## 12. Errors to handle

| Status | `error.code` | When | What the app should do |
|---|---|---|---|
| 0 | `network` | No internet or timeout (from the helper above) | Show "No internet" with a Retry button |
| 404 | `not_found` | Item deleted, hidden or unpublished | Show "This item is no longer available" and go back |
| 429 | `too_many_requests` | Too many requests from one IP | The helper waits and retries once; otherwise ask the user to try again shortly |
| 500+ | `server_error` | Server problem | Show the message with a Retry button |

---

## 13. Adding content

1. **Admin → Mehndi Design → Categories** (or **Prompt AI → Categories**): add categories.
2. **Mehndi Design → Designs** (or **Prompt AI → Prompts**): add items one by one, or click **Import from Excel** on the list page.
3. Tick **Published**. Unpublished items never reach the app.

**Ready-made import example:** `docs/apps/import_samples/`

| App | Excel | Images ZIP |
|---|---|---|
| Mehndi Design | `mehndi/mehndi_designs-sample.xlsx` | `mehndi/mehndi_designs-sample-images.zip` |
| Prompt AI | `prompt_ai/prompt_ai_prompts-sample.xlsx` | `prompt_ai/prompt_ai_prompts-sample-images.zip` |

Each has 6 rows: 5 published and 1 hidden, in 6 categories, with 2 featured. On the Import page, choose the Excel file and its ZIP, then click **Import**. The `image` column holds the file name from the ZIP. Sample items can be deleted afterwards from the list page (select them, then **Delete Selected**); deleting also removes their images from ImageKit.

**Import limits:** 500 rows per file, a 50 MB ZIP, 5 MB per image (JPG, PNG or WebP). If any row has a problem, nothing is imported and the page lists every problem.

---

## 14. Before publishing the app

- [ ] `API_BASE` points to `https://mandirpedia.com/api/v1`, not your computer.
- [ ] Lists use `thumbnail_url`; detail screens use `image_url`.
- [ ] Categories load once, not on every screen.
- [ ] Search waits until typing stops.
- [ ] No more pages are requested when `has_more` is `false`.
- [ ] Turn off Wi-Fi and mobile data: the app shows a message and a Retry button, and doesn't crash.
- [ ] Open a design or prompt, unpublish it in admin, then pull to refresh: the app handles 404.
- [ ] If login is used: the right app key, the token stored in SecureStore, and logout deletes it.

### Something isn't showing?

| Problem | Check |
|---|---|
| A list is empty | The item is **Published** and its category is **Active** |
| An image doesn't load | Open `image_url` in a browser. If it fails, re-upload the image in admin |
| Works on a phone but not in the emulator | Android emulator uses `10.0.2.2`, not `localhost` |
| `unknown_app` on login | Wrong `X-App-Key`, or the app is switched off in App Login Settings |
| `delivery_failed` on login | Email (Brevo) or WhatsApp (AiSensy) keys aren't set on the server |
