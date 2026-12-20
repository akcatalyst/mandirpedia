# Promo banners: our apps promoting each other

Show a banner in one app (for example Hanuman Chalisa) that promotes another (for example Mandirpedia), and count views, taps, closes and installs.

- **Admin:** Admin → **Promo Banners**
- **API code:** `app/controllers/api/v1/promos_controller.rb`
- **Models:** `PromoBanner`, `PromoEvent`

Base URL: `https://mandirpedia.com/api/v1`

---

## 1. Making a banner (admin)

1. **Admin → Apps:** make sure the app you want to promote has a logo and its **Play Store link** (and App Store link if it has one). The banner takes its store links from here.
2. **Admin → App Login Settings:** every app that will *show* banners needs a row there. Its **client key** is what the app sends as `X-App-Key`. Indian Space Hub can be added: pick it in the list and save.
3. **Admin → Promo Banners → New:**

| Section | What to fill in |
|---------|-----------------|
| Banner | Name (only you see it), app to promote, switched on, priority, start/end dates |
| Where it shows | Which apps show it (none ticked = all), placements, Android / iOS / both |
| Picture, GIF or video | Upload, or paste a link. JPG/PNG/WebP/GIF up to 2 MB, MP4 up to 5 MB. Videos get a still picture made for you |
| Text | Optional title, text and button, in English and Hindi. Button default: "Install" / "इंस्टॉल करें" |
| How often | Per person: most times a day, most times ever, minutes between showings, start after N app opens, hours hidden after closing / tapping, hide if already installed |

Sizes for each placement:

| Placement | Key | Size |
|-----------|-----|------|
| Top strip | `top_strip` | 1200×300 |
| Bottom strip | `bottom_strip` | 1200×300 |
| Full screen | `full_screen` | 1080×1920 |
| Card inside a list | `list_card` | 1080×1080 |

The promoted app never shows its own banner, and an app only gets banners for apps that have a store link on its platform.

### WhatsApp Channel banners

A banner can open the promoted app's **WhatsApp Channel** instead of its store page:

1. **Admin → Apps:** add the app's **WhatsApp Channel URL** (`https://whatsapp.com/channel/…`; in WhatsApp: Updates → your channel → Channel link).
2. **Admin → Promo Banners:** set **When tapped, open** to **The app's WhatsApp Channel**.

These banners show on Android and iOS, also inside the app itself and to people who already have it (the "own app" and "already installed" rules don't apply). The default button is "Join WhatsApp Channel" / "व्हाट्सऐप चैनल से जुड़ें". Taps are counted the same way; there are no installs to count. If the channel link is removed from the app, its banners stop being sent.

**Numbers:** the banner list shows views, taps, tap rate and installs for the last 30 days. Open a banner for all-time totals, people reached, a split by the app it was shown in, and a day-by-day table.

---

## 2. API

All requests except `go` send the calling app's key:

```
X-App-Key: <client key from Admin → App Login Settings>
```

### `GET /promos`: banners this app may show now

| Param | Example | |
|-------|---------|-|
| `platform` | `android` | `android` or `ios` |
| `lang` | `hi` | `hi` or `en` (default). Text falls back to English, then Hindi |
| `placement` | `bottom_strip` | Optional: only this placement |
| `package` | `com.kapildevpal.hanuman_chalisa` | This app's own package, so it never gets its own banner |
| `installed` | `com.mandirpedia,com.x` | Optional: our apps already on the phone (see section 5) |
| `device_id` | `3f2c…` | The app's random id. Lets the server enforce the daily and total limits too |
| `app_version` | `1.4.0` | Optional |

```json
{
  "banners": [
    {
      "id": 12,
      "placements": ["bottom_strip", "full_screen"],
      "priority": 5,
      "ends_at": "2027-01-31T18:30:00Z",
      "media": { "type": "video", "url": "https://ik.imagekit.io/…/a.mp4", "poster_url": "https://ik.imagekit.io/…/a.mp4/ik-thumbnail.jpg" },
      "title": "आज का पंचांग",
      "body": "आरती, चालीसा और ऑनलाइन पूजा – एक ऐप में",
      "cta": "इंस्टॉल करें",
      "link_type": "store",
      "app": {
        "name": "Mandirpedia",
        "logo_url": "https://…/logo.png",
        "android_package": "com.mandirpedia",
        "store_url": "https://play.google.com/store/apps/details?id=com.mandirpedia&referrer=utm_source%3Dakcatalyst…"
      },
      "go_url": "https://mandirpedia.com/api/v1/promos/12/go?from=hanuman_chalisa&platform=android",
      "frequency": {
        "max_per_day": 2, "max_total": null, "min_gap_minutes": 360, "min_app_opens": 3,
        "hide_after_close_hours": 72, "hide_after_click_hours": 168, "hide_if_installed": true
      }
    }
  ],
  "refresh_after_seconds": 600
}
```

Banners come sorted, best first. `media.type` is `image`, `gif` or `video`.

`link_type` is `store` or `whatsapp_channel`. For `whatsapp_channel`, `go_url` and `app.store_url` lead to the WhatsApp Channel (`https://whatsapp.com/channel/…`), and `android_package` is `null`. Apps that don't know `link_type` still work: `go_url` redirects to the channel.

### `GET /promos/:id/go`: when the user taps

Open `go_url` with `Linking.openURL`, adding `&device_id=…`. The server records the tap and redirects to the store with tracking added. **Don't also send a `click` event.** No `X-App-Key` needed (it's a plain link).

### `POST /promos/events`: views and closes, in batches

```json
{
  "device_id": "3f2c…",
  "platform": "android",
  "app_version": "1.4.0",
  "events": [
    { "banner_id": 12, "type": "view", "at": "2026-12-12T10:15:00Z" },
    { "banner_id": 12, "type": "close", "at": "2026-12-12T10:15:09Z" }
  ]
}
```

`type`: `view`, `close` (or `click` if you open `store_url` yourself instead of `go_url`). Up to 50 events a request; unknown banners and types are skipped. A time more than 7 days old or in the future becomes "now". Reply: `202 { "accepted": 2 }`.

### `POST /promos/installs`: first launch of the promoted app (Android)

The **promoted** app calls this once, on its first launch, with its own `X-App-Key` and the Play install referrer:

```json
{ "referrer": "utm_source=akcatalyst&utm_medium=promo_banner&utm_campaign=promo_12&utm_content=hanuman_chalisa", "device_id": "…", "platform": "android" }
```

Reply `{ "recorded": true }` if the install came from a banner, `{ "recorded": false }` otherwise (Google Play search, the website…). One install per device per banner. iOS can't do this; App Store Connect shows totals per campaign (`ct=promo12-hanuman_chalisa`).

### Limits (per IP address)

| Endpoint | Limit |
|----------|-------|
| `GET /promos` | 120 a minute |
| `POST /promos/events` | 60 a minute |
| `GET /promos/:id/go` | 60 a minute |
| `POST /promos/installs` | 10 an hour |

Errors look like `{ "error": { "code": "unknown_app", "message": "…" } }` (401 for a missing or wrong key, 422 for a missing `device_id`, 429 when over a limit).

---

## 3. In the app (Expo / React Native)

Packages:

```bash
npx expo install @react-native-async-storage/async-storage expo-crypto expo-application expo-image expo-video
```

The phone applies the "how often" rules itself, so they work offline. The server also refuses to hand out a banner once a device has reached its daily or total limit.

### `src/promo/promoClient.ts`

```ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from "expo-application";
import * as Crypto from "expo-crypto";
import { AppState, Linking, Platform } from "react-native";

const API = "https://mandirpedia.com/api/v1";
const APP_KEY = "PUT_THIS_APPS_CLIENT_KEY_HERE"; // Admin → App Login Settings (not a secret)
const OWN_PACKAGE = Application.applicationId ?? "";
const VERSION = Application.nativeApplicationVersion ?? "";
const KEYS = { device: "promo:device", cache: "promo:cache", state: "promo:state", queue: "promo:queue", opens: "promo:opens" };
const HOUR = 3600_000;

export type Placement = "top_strip" | "bottom_strip" | "full_screen" | "list_card";
export type Promo = {
  id: number;
  placements: Placement[];
  ends_at: string | null;
  media: { type: "image" | "gif" | "video"; url: string; poster_url: string | null };
  title: string | null;
  body: string | null;
  cta: string;
  link_type?: "store" | "whatsapp_channel";
  app: { name: string; logo_url: string | null; android_package: string | null; store_url: string };
  go_url: string;
  frequency: {
    max_per_day: number; max_total: number | null; min_gap_minutes: number; min_app_opens: number;
    hide_after_close_hours: number; hide_after_click_hours: number; hide_if_installed: boolean;
  };
};
type Seen = { days: Record<string, number>; total: number; last?: number; closedAt?: number; clickedAt?: number };

const read = async <T>(key: string, fallback: T): Promise<T> => {
  try { return JSON.parse((await AsyncStorage.getItem(key)) ?? "null") ?? fallback; } catch { return fallback; }
};
const write = (key: string, value: unknown) => AsyncStorage.setItem(key, JSON.stringify(value));
const today = () => new Date().toDateString();

/** A random id made once per install. Not the advertising id. */
export async function deviceId(): Promise<string> {
  let id = await AsyncStorage.getItem(KEYS.device);
  if (!id) {
    id = Crypto.randomUUID();
    await AsyncStorage.setItem(KEYS.device, id);
  }
  return id;
}

/** Call once each time the app starts (for "start after N app opens"). */
export async function countAppOpen() {
  await write(KEYS.opens, (await read(KEYS.opens, 0)) + 1);
}

/** Banners for this app; cached, refreshed every refresh_after_seconds. */
export async function loadPromos(lang: "en" | "hi", installed: string[] = []): Promise<Promo[]> {
  const cached = await read<{ at: number; ttl: number; lang: string; banners: Promo[] } | null>(KEYS.cache, null);
  if (cached && cached.lang === lang && Date.now() - cached.at < cached.ttl * 1000) return cached.banners;
  try {
    const qs = new URLSearchParams({
      platform: Platform.OS, lang, package: OWN_PACKAGE, installed: installed.join(","),
      device_id: await deviceId(), app_version: VERSION,
    });
    const res = await fetch(`${API}/promos?${qs}`, { headers: { "X-App-Key": APP_KEY, Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    await write(KEYS.cache, { at: Date.now(), ttl: data.refresh_after_seconds, lang, banners: data.banners });
    return data.banners;
  } catch {
    return cached?.banners ?? []; // offline: use the last list
  }
}

/** The first banner for this placement that passes every "how often" rule. */
export async function pickPromo(banners: Promo[], placement: Placement): Promise<Promo | null> {
  const seen = await read<Record<string, Seen>>(KEYS.state, {});
  const opens = await read(KEYS.opens, 0);
  const now = Date.now();
  return banners.find((b) => {
    const f = b.frequency;
    const s = seen[b.id] ?? { days: {}, total: 0 };
    if (!b.placements.includes(placement)) return false;
    if (b.ends_at && Date.parse(b.ends_at) <= now) return false;
    if (opens < f.min_app_opens) return false;
    if (f.max_per_day > 0 && (s.days[today()] ?? 0) >= f.max_per_day) return false;
    if (f.max_total && s.total >= f.max_total) return false;
    if (s.last && now - s.last < f.min_gap_minutes * 60_000) return false;
    if (s.closedAt && now - s.closedAt < f.hide_after_close_hours * HOUR) return false;
    if (s.clickedAt && now - s.clickedAt < f.hide_after_click_hours * HOUR) return false;
    return true;
  }) ?? null;
}

async function remember(id: number, change: (s: Seen) => void) {
  const seen = await read<Record<string, Seen>>(KEYS.state, {});
  const s = seen[id] ?? { days: {}, total: 0 };
  change(s);
  seen[id] = s;
  await write(KEYS.state, seen);
}

async function queue(banner_id: number, type: "view" | "close" | "click") {
  const list = await read<object[]>(KEYS.queue, []);
  list.push({ banner_id, type, at: new Date().toISOString() });
  await write(KEYS.queue, list.slice(-200));
  if (list.length >= 10) flushPromoEvents();
}

/** Call when a banner is actually on screen (once per showing). */
export async function markShown(b: Promo) {
  await remember(b.id, (s) => {
    s.days = { [today()]: (s.days[today()] ?? 0) + 1 }; // keep only today
    s.total += 1;
    s.last = Date.now();
  });
  await queue(b.id, "view");
}

export async function markClosed(b: Promo) {
  await remember(b.id, (s) => { s.closedAt = Date.now(); });
  await queue(b.id, "close");
}

/** The tap: the server counts it and sends the user to the store (or WhatsApp Channel). */
export async function openPromo(b: Promo) {
  await remember(b.id, (s) => { s.clickedAt = Date.now(); });
  if (b.link_type === "whatsapp_channel") {
    // Open the channel link itself so the phone goes straight into WhatsApp
    // (a redirect through our server may stop in the browser), and count the tap.
    await queue(b.id, "click");
    flushPromoEvents();
    Linking.openURL(b.app.store_url).catch(() => {});
    return;
  }
  const id = await deviceId();
  Linking.openURL(`${b.go_url}&device_id=${encodeURIComponent(id)}&app_version=${encodeURIComponent(VERSION)}`)
    .catch(() => Linking.openURL(b.app.store_url));
}

let flushing = false;
export async function flushPromoEvents() {
  if (flushing) return;
  flushing = true;
  try {
    const list = await read<object[]>(KEYS.queue, []);
    if (!list.length) return;
    const res = await fetch(`${API}/promos/events`, {
      method: "POST",
      headers: { "X-App-Key": APP_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ device_id: await deviceId(), platform: Platform.OS, app_version: VERSION, events: list.slice(0, 50) }),
    });
    if (res.ok || res.status === 422) await write(KEYS.queue, list.slice(50)); // 422 = bad data, don't retry
  } catch {
    // offline: try again later
  } finally {
    flushing = false;
  }
}

// Send what's waiting whenever the app goes to the background.
AppState.addEventListener("change", (state) => { if (state === "background") flushPromoEvents(); });
```

### `src/promo/PromoSlot.tsx`

```tsx
import { useEffect, useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { useVideoPlayer, VideoView } from "expo-video";
import { loadPromos, markClosed, markShown, openPromo, pickPromo, Placement, Promo } from "./promoClient";

const RATIO: Record<Placement, number> = { top_strip: 4, bottom_strip: 4, list_card: 1, full_screen: 9 / 16 };

function Media({ promo, ratio }: { promo: Promo; ratio: number }) {
  if (promo.media.type === "video") return <PromoVideo promo={promo} ratio={ratio} />;
  // expo-image plays GIFs too
  return <Image source={promo.media.url} style={{ width: "100%", aspectRatio: ratio }} contentFit="cover" />;
}

function PromoVideo({ promo, ratio }: { promo: Promo; ratio: number }) {
  const player = useVideoPlayer(promo.media.url, (p) => { p.loop = true; p.muted = true; p.play(); });
  return <VideoView player={player} style={{ width: "100%", aspectRatio: ratio }} contentFit="cover" nativeControls={false} />;
}

/** <PromoSlot placement="bottom_strip" lang="hi" /> shows a banner or nothing. */
export function PromoSlot({ placement, lang }: { placement: Placement; lang: "en" | "hi" }) {
  const [promo, setPromo] = useState<Promo | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const picked = await pickPromo(await loadPromos(lang), placement);
      if (alive && picked) {
        setPromo(picked);
        markShown(picked);
      }
    })();
    return () => { alive = false; };
  }, [placement, lang]);

  if (!promo) return null;
  const close = () => { markClosed(promo); setPromo(null); };
  const tap = () => { openPromo(promo); setPromo(null); };

  const card = (
    <View style={{ backgroundColor: "#fff", borderRadius: 16, overflow: "hidden" }}>
      <Pressable onPress={tap} accessibilityRole="button" accessibilityLabel={`${promo.cta}: ${promo.app.name}`}>
        <Media promo={promo} ratio={RATIO[placement]} />
        {(promo.title || promo.body) && (
          <View style={{ padding: 12 }}>
            {promo.title && <Text style={{ fontWeight: "700", fontSize: 16 }}>{promo.title}</Text>}
            {promo.body && <Text style={{ color: "#555", marginTop: 2 }}>{promo.body}</Text>}
          </View>
        )}
        <Text style={{ margin: 12, marginTop: 0, textAlign: "center", padding: 10, borderRadius: 10, backgroundColor: "#01875f", color: "#fff", fontWeight: "700" }}>
          {promo.cta}
        </Text>
      </Pressable>
      <Pressable onPress={close} hitSlop={12} accessibilityLabel="Close" style={{ position: "absolute", top: 6, right: 6, backgroundColor: "#0008", borderRadius: 14, width: 28, height: 28, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ color: "#fff", fontSize: 18 }}>×</Text>
      </Pressable>
      <Text style={{ position: "absolute", top: 8, left: 8, fontSize: 10, color: "#fff", backgroundColor: "#0006", paddingHorizontal: 6, borderRadius: 4 }}>
        Our app
      </Text>
    </View>
  );

  if (placement === "full_screen") {
    return (
      <Modal transparent animationType="fade" onRequestClose={close}>
        <View style={{ flex: 1, backgroundColor: "#000c", justifyContent: "center", padding: 24 }}>{card}</View>
      </Modal>
    );
  }
  return <View style={{ marginHorizontal: 12, marginVertical: 8 }}>{card}</View>;
}
```

### Wiring it up

```tsx
// app/_layout.tsx – once when the app starts
useEffect(() => { countAppOpen(); }, []);

// Any screen
<PromoSlot placement="bottom_strip" lang={language} />

// Home screen, at most a full-screen banner per the admin's rules
<PromoSlot placement="full_screen" lang={language} />

// Inside a FlatList, e.g. after the 6th item
renderItem={({ item, index }) => (<>{index === 5 && <PromoSlot placement="list_card" lang={language} />}<Row item={item} /></>)}
```

Only mount a `full_screen` slot on one screen, and not right at launch: let users reach your content first.

---

## 4. Counting installs (Android, in each promoted app)

Needs a development build (not Expo Go):

```bash
npx expo install react-native-play-install-referrer
```

```ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { PlayInstallReferrer } from "react-native-play-install-referrer";
import { deviceId } from "@/promo/promoClient";

const API = "https://mandirpedia.com/api/v1";
const APP_KEY = "PUT_THIS_APPS_CLIENT_KEY_HERE";

/** Once per install: was it a banner in one of our other apps? */
export async function reportInstallOnce() {
  if (Platform.OS !== "android" || (await AsyncStorage.getItem("promo:install-reported"))) return;
  PlayInstallReferrer.getInstallReferrerInfo(async (info, error) => {
    if (error || !info?.installReferrer) return;
    try {
      await fetch(`${API}/promos/installs`, {
        method: "POST",
        headers: { "X-App-Key": APP_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ referrer: info.installReferrer, device_id: await deviceId(), platform: "android" }),
      });
      await AsyncStorage.setItem("promo:install-reported", "1");
    } catch {
      // try again next launch
    }
  });
}
```

Call `reportInstallOnce()` in `app/_layout.tsx` next to `countAppOpen()`. It does nothing for installs that didn't come from a banner.

---

## 5. "Already installed" (optional)

Android 11 and later only let an app see the other apps it names in its manifest, so `installed` is optional. If you skip it, users who already have an app may still see its banner. To fill it in:

1. Give each of our apps a URL scheme (`"scheme": "mandirpedia"` in its `app.json`).
2. In the app that shows banners, declare those schemes in the Android manifest's `<queries>` (with a config plugin), then check each with `Linking.canOpenURL("mandirpedia://")`.
3. Send the packages that answered `true` as `installed`.

---

## 6. Before releasing

- **Privacy policy and Play "Data safety":** the app now sends a random app id, app version and banner views/taps to our server (for analytics, not advertising). Add that to each app's privacy policy and Data safety form.
- **Play "Contains ads":** banners for your own apps are usually not counted as ads, but check Google Play's current ads policy and answer the question in Play Console.
- Make a test banner limited to one app, switch it on, and check views, taps and an install show up in Admin → Promo Banners. Switch it off or delete it afterwards.
