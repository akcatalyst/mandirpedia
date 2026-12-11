# App Content: API guide

APIs that give our apps their content: **Mehndi designs** and **AI prompts**. You add content in the admin panel, and the apps read it.

Everything here is **public**. No login, key or token is needed.

| App | `APP_NAME` | Add content in |
|---|---|---|
| Mehndi Design | `mehndi_design` | Admin → Mehndi Design |
| Prompt AI | `prompt_ai` | Admin → Prompt AI |

**Base URL**

```
Production:        https://mandirpedia.com/api/v1/app_content
Your computer:     http://localhost:3000/api/v1/app_content
Android emulator:  http://10.0.2.2:3000/api/v1/app_content
```

| API | What it does |
|---|---|
| `GET /APP_NAME/categories` | List categories |
| `GET /APP_NAME/items` | List, search and filter |
| `GET /APP_NAME/items/ID` | One item |
| `GET /APP_NAME/items/ID/image` | The image file (use `image_url` instead of building this yourself) |

---

## 1. Categories

```bash
curl "$BASE/mehndi_design/categories"
```

```json
{
  "categories": [
    { "id": 1, "name": "Bridal", "slug": "bridal", "items_count": 24 }
  ]
}
```

Use `slug` to filter items.

## 2. List items

```bash
curl "$BASE/mehndi_design/items?category=bridal&page=1"
```

| Parameter | Meaning | Default |
|---|---|---|
| `category` | Category `slug` | All |
| `query` | Search in title, description, prompt and tags | None |
| `featured` | `true` for featured items only | All |
| `page` | Page number | 1 |
| `per_page` | Items per page, up to 50 | 20 |

```json
{
  "items": [
    {
      "id": 7,
      "title": "Full hand bridal",
      "description": null,
      "prompt": null,
      "ai_tool": null,
      "image_url": "https://mandirpedia.com/api/v1/app_content/mehndi_design/items/7/image?v=15",
      "category": { "id": 1, "name": "Bridal", "slug": "bridal" },
      "tags": ["bridal", "full hand"],
      "featured": true,
      "created_at": "2026-12-11T10:30:00.000Z"
    }
  ],
  "page": 1,
  "per_page": 20,
  "total": 24,
  "has_more": true
}
```

- Keep asking for the next `page` while `has_more` is `true`.
- `description`, `prompt`, `ai_tool` and `category` can be `null`.
- For Prompt AI, `prompt` is the text to copy and `ai_tool` is where to use it, such as "Gemini".
- Items come in `display_order`, lowest first, then newest first.

## 3. One item

```bash
curl "$BASE/prompt_ai/items/12"
```

```json
{ "item": { "id": 12, "title": "Retro portrait", "prompt": "...", "...": "same fields as above" } }
```

## 4. Show an image

Put `image_url` straight into an image component. It changes whenever the image does, so apps can cache it.

```tsx
<Image source={{ uri: item.image_url }} style={{ width: 160, height: 200 }} />
```

## 5. Errors

```json
{ "error": { "code": "not_found", "message": "Not found." } }
```

| Status | `code` | Meaning |
|---|---|---|
| 404 | `unknown_app` | `APP_NAME` is wrong |
| 404 | `not_found` | Item doesn't exist, is hidden, or belongs to another app |

---

## 6. Ready-made client

Copy into your app as `appContent.ts`. It has no dependencies.

```ts
const BASE_URL = "https://mandirpedia.com/api/v1/app_content";
const APP_NAME = "mehndi_design"; // or "prompt_ai"

export type Category = { id: number; name: string; slug: string; items_count: number };

export type Item = {
  id: number;
  title: string;
  description: string | null;
  prompt: string | null;
  ai_tool: string | null;
  image_url: string;
  category: { id: number; name: string; slug: string } | null;
  tags: string[];
  featured: boolean;
  created_at: string;
};

export type ItemPage = { items: Item[]; page: number; per_page: number; total: number; has_more: boolean };

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${APP_NAME}${path}`);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error?.message ?? "Something went wrong. Please try again.");
  return data as T;
}

export const getCategories = async () => (await get<{ categories: Category[] }>("/categories")).categories;

export function getItems(
  opts: { category?: string; query?: string; featured?: boolean; page?: number; per_page?: number } = {}
) {
  const params = Object.entries(opts)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
    .join("&");
  return get<ItemPage>(`/items${params ? `?${params}` : ""}`);
}

export const getItem = async (id: number) => (await get<{ item: Item }>(`/items/${id}`)).item;
```

```ts
const { items, has_more } = await getItems({ category: "bridal", page: 1 });
```

---

## 7. Adding content (admin panel)

1. **Admin → Mehndi Design → Categories:** add categories, such as Bridal or Arabic.
2. **Admin → Mehndi Design → Designs:** add a title and upload a JPG, PNG or WebP image up to 5 MB, or paste an image link.
3. Tick **Published**. Items stay hidden from the app until you do.

Hiding a category also hides everything in it. Images are sent at the size you upload, so smaller files make the app faster.

## 8. Server setup

- Run `bin/rails db:migrate` (the Docker start script does this for you).
- Uploaded images are kept in the `mandirpedia_storage` volume, set in `config/deploy.yml`. **Back it up**, because the database backup doesn't include images.
- If `image_url` shows the wrong domain, set `PUBLIC_API_URL`, for example `https://mandirpedia.com`.
- Websites on other domains also need adding in `config/initializers/cors.rb`. Mobile apps don't.

## 9. Adding another app's content

Make sure the app is in `app/models/concerns/app_source.rb`, then add one line to the list at the top of `app/admin/app_content/content.rb`. The APIs work for it automatically.
