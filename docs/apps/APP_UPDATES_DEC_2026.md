# App updates – December 2026

What changed in the backend and on paraspur.com, and what to change in the apps.
Read this together with [MOBILE_APP_INTEGRATION.md](MOBILE_APP_INTEGRATION.md), which covers the Mehndi and Prompt AI APIs, login and screens.

| # | Change | Needed in the app? |
|---|--------|--------------------|
| 1 | Every design and prompt has its own web page | **Yes:** share that link instead of the image link |
| 2 | New feedback API (`POST /site_messages`) | **Yes:** add a "Contact us / Feedback" screen |
| 3 | Website links can open in the app (Android App Links) | Optional |
| 4 | paraspur.com shows a "Get the app" bar on Android | No: just read the numbers in Play Console |
| 5 | Email sending is off in production | **Do this before relying on email login** |
| 6 | Promo banners: apps promoting each other | When ready: see [the promo banner guide](../../backend/app/controllers/api/v1/promos/README.md) |
| 7 | Popular, Trending and Latest lists, counts, likes and favourites (Mehndi, Prompt AI) | When ready: see [POPULARITY_API.md](POPULARITY_API.md) |

Base URL for everything below: `https://mandirpedia.com/api/v1`

---

## 1. Share the web page, not the image

Every design and prompt now has its own page on paraspur.com, built from the same API data:

```
https://paraspur.com/mehndi/design/<title-slug>-<first 8 characters of id>/
https://paraspur.com/aiprompt/<title-slug>-<first 8 characters of id>/
```

Example: `https://paraspur.com/mehndi/design/elegant-peacock-mandala-mehendi-design-for-hands-b5579614/`

Why share this link instead of `image_url`:

- WhatsApp shows the picture, title and description as a preview card.
- The person who opens it sees a proper page with a Copy button (prompts), related items and your app's install link.
- Every share is a link to the site, which helps it rank in Google.

Pages are built once a day. A link to an item added since the last build still works: the site's 404 page finds the item and opens it in the gallery.

### `src/lib/webLinks.ts`

Copy this exactly. It must produce the same slug as the website (`src/content-cards.js` in the paraspur repo), or the link will go through the 404 redirect.

```ts
const SITE = "https://paraspur.com";

/** "Elegant Peacock Mandala!" → "elegant-peacock-mandala" (ASCII only, max 60 chars). */
export function slugify(text: string | null | undefined): string {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");
}

function itemUrl(base: string, item: { id: string; title: string }, fallback: string): string {
  return `${SITE}${base}${slugify(item.title) || fallback}-${item.id.slice(0, 8)}/`;
}

export const designUrl = (d: { id: string; title: string }) => itemUrl("/mehndi/design/", d, "mehndi-design");
export const promptUrl = (p: { id: string; title: string }) => itemUrl("/aiprompt/", p, "ai-prompt");
```

### Use it in the share buttons

This replaces the `Share.share({ message: \`${design.title}\n${design.image_url}\` })` line in section 8 of the integration guide.

```tsx
import { Share } from "react-native";
import { designUrl, promptUrl } from "@/lib/webLinks";

// One design
Share.share({ message: `${design.title} – mehndi design\n${designUrl(design)}` });

// One prompt
Share.share({ message: `${prompt.title} – AI photo prompt\n${promptUrl(prompt)}` });
```

Test it: share one item to yourself on WhatsApp and check that the preview shows the picture.

---

## 2. Feedback / "Contact us" screen

Messages go to the same place as the paraspur.com contact form:

- saved in **admin → Site Messages** (with status: unread, replied, done, spam)
- emailed to **akcatalystsoftware@gmail.com**, with Reply-To set to the user's email, so you can answer with plain Reply (needs step 5)

No login is needed.

### Request

`POST /site_messages` with `Content-Type: application/json`

| Field | Required | Rules |
|-------|----------|-------|
| `site` | yes | The app's key, one of: `hanuman-chalisa`, `mandirpedia`, `trending-ai-prompts`, `mehndi-design`, `indian-space-hub` |
| `full_name` | yes | 2–100 characters |
| `email` | yes | A valid email, up to 200 characters |
| `phone` | no | Up to 20 characters: digits, spaces, `+ ( ) -` |
| `category` | yes | Use `App Feedback` or `Bug Report` in apps (`General Inquiry` also works) |
| `message` | yes | 10–5,000 characters |
| `page_url` | no | Up to 500 characters. Apps: send the app version and device, e.g. `app:hanuman-chalisa@1.4.0 android 14` |

```json
{
  "site": "hanuman-chalisa",
  "full_name": "Ram Kumar",
  "email": "ram@example.com",
  "category": "Bug Report",
  "message": "The audio stops when the screen locks.",
  "page_url": "app:hanuman-chalisa@1.4.0 android 14"
}
```

### Responses

| Status | Body | Meaning |
|--------|------|---------|
| `201` | `{ "message": "Message received", "id": 42 }` | Saved (and emailed) |
| `200` | `{ "message": "Message received" }` | Same email and message already sent in the last hour; treat as success |
| `422` | `{ "error": { "code": "invalid", "message": "Email is invalid" } }` | Show `message` to the user |
| `429` | `{ "error": { "code": "too_many_requests", ... } }` | More than 5 messages an hour from this IP; ask them to try later |

### `src/api/feedback.ts`

```ts
const API = "https://mandirpedia.com/api/v1";

export type AppKey = "hanuman-chalisa" | "mandirpedia" | "trending-ai-prompts" | "mehndi-design" | "indian-space-hub";

export type Feedback = {
  full_name: string;
  email: string;
  phone?: string;
  category: "App Feedback" | "Bug Report" | "General Inquiry";
  message: string;
};

export async function sendFeedback(site: AppKey, data: Feedback, appInfo: string): Promise<void> {
  const res = await fetch(`${API}/site_messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, site, page_url: appInfo }),
  });
  if (res.ok) return; // 201 or 200
  const body = await res.json().catch(() => ({}));
  if (res.status === 429) throw new Error("Too many messages. Please try again in an hour.");
  throw new Error(body?.error?.message || "Could not send. Please check your internet and try again.");
}
```

### Screen (Expo)

```tsx
import { useState } from "react";
import { Alert, Platform, Pressable, ScrollView, Text, TextInput } from "react-native";
import * as Application from "expo-application";
import { sendFeedback, Feedback } from "@/api/feedback";

const APP_KEY = "hanuman-chalisa"; // change per app

export default function FeedbackScreen() {
  const [form, setForm] = useState<Feedback>({ full_name: "", email: "", category: "App Feedback", message: "" });
  const [sending, setSending] = useState(false);
  const set = (k: keyof Feedback) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit() {
    if (form.message.trim().length < 10) return Alert.alert("Please write a little more (at least 10 letters).");
    setSending(true);
    try {
      const info = `app:${APP_KEY}@${Application.nativeApplicationVersion} ${Platform.OS} ${Platform.Version}`;
      await sendFeedback(APP_KEY, { ...form, message: form.message.trim() }, info);
      Alert.alert("Thank you!", "We have received your message and will reply by email.");
      setForm((f) => ({ ...f, message: "" }));
    } catch (e) {
      Alert.alert("Not sent", (e as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
      <TextInput placeholder="Your name" value={form.full_name} onChangeText={set("full_name")} autoComplete="name" />
      <TextInput placeholder="Email" value={form.email} onChangeText={set("email")} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <TextInput placeholder="Message" value={form.message} onChangeText={set("message")} multiline numberOfLines={5} />
      {/* category picker: "App Feedback" | "Bug Report" */}
      <Pressable onPress={submit} disabled={sending}>
        <Text>{sending ? "Sending…" : "Send"}</Text>
      </Pressable>
    </ScrollView>
  );
}
```

If the user is logged in (shared login), fill `full_name` and `email` from `/app_shared_login/me` so they don't have to type them.

Adding a new app later: add its key to `SiteMessage::SITES` in `backend/app/models/site_message.rb` and deploy, otherwise its messages get a 422.

---

## 3. Open website links in the app (optional)

When someone taps a paraspur.com link to a prompt on an Android phone with the app installed, Android can open the app instead of the browser. This needs a change in **both** places.

**a) The app** (`app.json`), e.g. for the Trending AI Prompts app:

```json
{
  "expo": {
    "android": {
      "intentFilters": [
        {
          "action": "VIEW",
          "autoVerify": true,
          "data": [{ "scheme": "https", "host": "paraspur.com", "pathPrefix": "/aiprompt/" }],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}
```

The Mehndi app would use `"pathPrefix": "/mehndi/design/"`.

**b) The website:** `https://paraspur.com/.well-known/assetlinks.json` must list the app's package name and its **SHA-256 signing certificate fingerprint**. Find it in Play Console on your app's **App integrity** page, under **App signing key certificate** (use the app signing key, not the upload key). Send me the fingerprint and I'll add the file to paraspur.com. It is public information, not a secret.

**c) Find the item from the link.** The link holds only the first 8 characters of the id, so look it up:

```ts
const API = "https://mandirpedia.com/api/v1";

/** "/aiprompt/some-title-c0b12be9/" → the full prompt, or null. */
export async function promptFromWebPath(path: string) {
  const m = path.match(/^\/aiprompt\/(?:([a-z0-9-]*)-)?([0-9a-f]{8})\/?$/);
  if (!m) return null;
  const find = async (url: string) => {
    const data = await fetch(url).then((r) => (r.ok ? r.json() : { prompts: [] }));
    return (data.prompts as { id: string }[]).find((p) => p.id.startsWith(m[2])) ?? null;
  };
  return (
    (await find(`${API}/prompt_ai/prompts?per_page=50`)) ??
    (m[1] ? await find(`${API}/prompt_ai/prompts?per_page=50&query=${encodeURIComponent(m[1].replace(/-/g, " "))}`) : null)
  );
}
```

With Expo Router, put this in `app/+native-intent.tsx` (or the screen that handles unknown links) and navigate to the prompt screen with the full id. For designs, use the same code with `/mehndi/design/`, `/mehndi/designs` and `data.designs`.

---

## 4. Installs from paraspur.com

paraspur.com now shows a small "Install" bar to Android phone visitors (after 8 seconds or some scrolling; closing it hides it for 7 days). Which app it shows:

| Pages | App |
|-------|-----|
| `/aiprompt/…`, `/mehndi/…` | Trending AI Photo Edit Prompts (`com.trendingaiprompt.app`) |
| Temple, history, Tulsidas, Ayodhya pages | Hanuman Chalisa (`com.kapildevpal.hanuman_chalisa`) |
| Everything else | Mandirpedia (`com.mandirpedia`) |

Its Play link carries `referrer=utm_source=paraspur&utm_medium=web_prompt&utm_campaign=<section>`. No app change is needed. To see the installs, open the app's store performance / acquisition report in Play Console and look at traffic sources for the `paraspur` UTM source. Google needs a few days of data before it shows.

To change the apps, texts or page rules: `src/app-prompt.js` and `src/components/apps.js` in the paraspur repo. When the banner API is built, this can move to admin.

---

## 5. Turn on email in production (important)

Production has **no SMTP settings**, so the backend sends no email at all. That affects:

- the email login code (`POST /app_shared_login/otp/request` with an email); users never receive it
- the copy of each contact or feedback message (they are still saved in admin)

To fix it with Brevo:

1. Add `SMTP_USERNAME`, `SMTP_PASSWORD` and `MAIL_FROM` (a sender address verified in Brevo) to `.kamal/secrets`.
2. Add the same three names under `env: secret:` in `config/deploy.yml`.
3. Run `kamal deploy`.

Do steps 1 and 2 together: if `deploy.yml` names a secret that `.kamal/secrets` doesn't have, the deploy fails.

Optional: `SMTP_ADDRESS` and `SMTP_PORT` (default `smtp-relay.brevo.com` and `587`), and `CONTACT_INBOX` to send messages to a different inbox.

---

## Checklist for the next app release

- [ ] Share buttons use `designUrl()` / `promptUrl()` (section 1)
- [ ] Feedback screen sends to `/site_messages` with the right `site` key (section 2)
- [ ] Sent a test message and saw it in admin → Site Messages
- [ ] SMTP secrets added and deployed, then got a login code by email (section 5)
- [ ] Optional: App Links set up and fingerprint sent for `assetlinks.json` (section 3)
