# Prompt AI: API guide

APIs for the **Prompt AI** app. You add prompts in the admin panel, and the app reads them.

They are **public**: no login, key or token is needed.

```
Production:        https://mandirpedia.com/api/v1/prompt_ai
Your computer:     http://localhost:3000/api/v1/prompt_ai
Android emulator:  http://10.0.2.2:3000/api/v1/prompt_ai
```

| API | What it does |
|---|---|
| `GET /categories` | List categories |
| `GET /prompts` | List, search and filter prompts |
| `GET /prompts/UUID` | One prompt |
| `GET /prompts/UUID/image` | The image file (use `image_url` instead of building this yourself) |

## 1. Categories

```bash
curl "$BASE/categories"
```

```json
{
  "categories": [
    { "name": "Portrait", "slug": "portrait", "prompts_count": 24 }
  ]
}
```

Use `slug` to filter prompts.

## 2. List prompts

```bash
curl "$BASE/prompts?category=portrait&page=1"
```

| Parameter | Meaning | Default |
|---|---|---|
| `category` | Category `slug` | All |
| `query` | Search in title, description, prompt and tags | None |
| `featured` | `true` for featured prompts only | All |
| `page` | Page number | 1 |
| `per_page` | How many per page, up to 50 | 20 |

```json
{
  "prompts": [
    {
      "id": "3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64",
      "title": "Retro portrait",
      "description": null,
      "prompt": "Turn this photo into a retro portrait...",
      "ai_tool": "Gemini",
      "image_url": "https://mandirpedia.com/api/v1/prompt_ai/prompts/3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64/image?v=a81f3c09de",
      "category": { "name": "Portrait", "slug": "portrait" },
      "tags": ["portrait", "retro"],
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

- `id` is a UUID (text, not a number).
- Keep asking for the next `page` while `has_more` is `true`.
- `description` and `category` can be `null`.
- `prompt` is the text users copy. `ai_tool` is where to use it, such as "Gemini", and can be `null`.
- Lowest `display_order` comes first, then newest.

## 3. One prompt

```bash
curl "$BASE/prompts/3f2b8c1e-9d4a-4e6b-a1c7-5f0e8d2b9a64"
```

Returns `{ "prompt": { ... } }` with the same fields as above.

## 4. Show an image

Put `image_url` straight into an image component. It changes whenever the image does, so the app can cache it.

```tsx
<Image source={{ uri: prompt.image_url }} style={{ width: 160, height: 200 }} />
```

## 5. Errors

If a prompt doesn't exist or is hidden, you get status 404:

```json
{ "error": { "code": "not_found", "message": "Not found." } }
```

Too many requests gives status 429:

```json
{ "error": { "code": "too_many_requests", "message": "Too many requests. Please try again in a few minutes." } }
```

**Limits for each IP address, per minute:** 300 requests per type of list, and 1,500 images. Testing on your own computer through `localhost` isn't limited.

## 6. Ready-made client

Copy into your app as `promptAiApi.ts`. It has no dependencies.

```ts
const BASE_URL = "https://mandirpedia.com/api/v1/prompt_ai";

export type Category = { name: string; slug: string; prompts_count: number };

export type Prompt = {
  id: string; // UUID
  title: string;
  description: string | null;
  prompt: string;
  ai_tool: string | null;
  image_url: string;
  category: { name: string; slug: string } | null;
  tags: string[];
  featured: boolean;
  created_at: string;
};

export type PromptPage = { prompts: Prompt[]; page: number; per_page: number; total: number; has_more: boolean };

async function get<T>(path: string): Promise<T> {
  const res = await fetch(BASE_URL + path);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error?.message ?? "Something went wrong. Please try again.");
  return data as T;
}

export const getCategories = async () => (await get<{ categories: Category[] }>("/categories")).categories;

export function getPrompts(
  opts: { category?: string; query?: string; featured?: boolean; page?: number; per_page?: number } = {}
) {
  const params = Object.entries(opts)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
    .join("&");
  return get<PromptPage>(`/prompts${params ? `?${params}` : ""}`);
}

export const getPrompt = async (id: string) => (await get<{ prompt: Prompt }>(`/prompts/${id}`)).prompt;
```

```ts
const { prompts, has_more } = await getPrompts({ category: "portrait", page: 1 });
```

## 7. Adding prompts (admin panel)

1. **Admin → Prompt AI → Categories:** add categories, such as Portrait.
2. **Admin → Prompt AI → Prompts:** fill in the details and upload a JPG, PNG or WebP image up to 5 MB, or paste an image link.
3. Tick **Published**. It stays hidden from the app until you do.

**Adding many at once:** click **Import from Excel** on the list page. Download the template, fill it in, and upload it with a ZIP of your images. To edit many at once, use **Export to Excel**, change the file and import it again.

Hiding a category also hides everything in it. Images are sent at the size you upload, so smaller files make the app faster.

## 8. Server setup

- Run `bin/rails db:migrate` (the Docker start script does this for you).
- Uploaded images are kept in the `mandirpedia_storage` volume, set in `config/deploy.yml`. **Back it up**, because the database backup doesn't include images.
- If `image_url` shows the wrong domain, set `PUBLIC_API_URL`, for example `https://mandirpedia.com`.
- Websites on other domains also need adding in `config/initializers/cors.rb`. Mobile apps don't.

## 9. Code map

| What | Where (inside `backend/`) |
|---|---|
| APIs | `app/controllers/api/v1/prompt_ai/` |
| Models | `app/models/prompt_ai/` |
| Admin pages | `app/admin/prompt_ai/` |
| Tables | `prompt_ai_categories`, `prompt_ai_prompts` |
| Code shared with the other app | `app/models/concerns/app_item.rb`, `app/models/concerns/app_category.rb`, `app/controllers/concerns/app_content_api.rb` |
