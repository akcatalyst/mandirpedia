# App Shared Login: API guide

One login system for all our apps. A user logs in with a 6-digit code (OTP) sent by **email** or **WhatsApp**. One account works in every app, and the admin panel shows who uses which app.

| App | Name in the API |
|---|---|
| Hanuman Chalisa | `hanuman_chalisa` |
| Mandirpedia | `mandirpedia` |
| Prompt AI | `prompt_ai` |
| Mehndi Design | `mehndi_design` |

**Contents:** [Quick start](#1-quick-start) · [Endpoints](#2-endpoints) · [Errors](#3-errors) · [Ready-made client](#4-ready-made-client) · [Login screen checklist](#5-login-screen-checklist) · [Testing](#6-testing-on-your-computer) · [Server setup](#7-server-setup) · [Adding an app](#8-adding-a-new-app) · [Protecting other APIs](#9-protecting-other-apis) · [Code map](#10-code-map)

---

## 1. Quick start

**Base URL**

```
Production:        https://YOUR-BACKEND-DOMAIN/api/v1/app_shared_login
Your computer:     http://localhost:3000/api/v1/app_shared_login
Android emulator:  http://10.0.2.2:3000/api/v1/app_shared_login
```

**Headers**

| Header | When | Value |
|---|---|---|
| `X-App-Key` | Every request | The app's key, from **Admin → App Login Settings** |
| `Content-Type` | `POST` and `PATCH` | `application/json` |
| `Authorization` | Endpoints marked 🔒 | `Bearer <token>` |

Each app has its own key, and production keys differ from local ones. The key is not a secret. It only says which app is calling.

**Login flow**

```
1. GET  /options       → which buttons to show (email, WhatsApp or both)
2. POST /otp/request   → user receives a 6-digit code
3. POST /otp/verify    → you get a token; save it on the phone
4. GET  /me            → on each app start, check the token still works
```

There is no separate signup. The first successful login creates the account.

---

## 2. Endpoints

| Method | Path | Login needed | What it does |
|---|---|---|---|
| GET | [`/options`](#get-options) | | Login buttons to show |
| POST | [`/otp/request`](#post-otprequest) | | Send a code |
| POST | [`/otp/verify`](#post-otpverify) | | Check the code, get a token |
| GET | [`/me`](#get-me) | 🔒 | Get profile |
| PATCH | [`/me`](#patch-me) | 🔒 | Change name |
| DELETE | [`/me`](#delete-me) | 🔒 | Delete account |
| DELETE | [`/logout`](#delete-logout) | 🔒 | Log out everywhere |

### GET /options

Call this before showing the login screen.

```bash
curl "$BASE/options" -H "X-App-Key: $KEY"
```

```json
{
  "app": "mehndi_design",
  "name": "Mehndi Design",
  "logo_url": null,
  "login_methods": ["email", "whatsapp"]
}
```

Show one button for each entry in `login_methods`. If it is empty, login is switched off for this app.

### POST /otp/request

Sends a code. Use the same endpoint for "Resend code".

| Field | Value |
|---|---|
| `method` | `"email"` or `"whatsapp"` |
| `identifier` | Email address or phone number |

A 10-digit phone number is treated as Indian (+91). For other countries, include the country code.

```bash
curl -X POST "$BASE/otp/request" \
  -H "X-App-Key: $KEY" -H "Content-Type: application/json" \
  -d '{"method":"whatsapp","identifier":"9876543210"}'
```

```json
{
  "status": "sent",
  "method": "whatsapp",
  "identifier": "919876543210",
  "expires_in": 600,
  "resend_in": 60
}
```

`expires_in` is how many seconds the code lasts. `resend_in` is how many seconds to wait before allowing a resend.

Possible errors: `method_disabled`, `invalid_method`, `invalid_email`, `invalid_phone`, `otp_cooldown`, `otp_rate_limited`, `delivery_failed`

### POST /otp/verify

Send the same `method` and `identifier` again, plus the code.

```bash
curl -X POST "$BASE/otp/verify" \
  -H "X-App-Key: $KEY" -H "Content-Type: application/json" \
  -d '{"method":"whatsapp","identifier":"9876543210","code":"482913"}'
```

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": "3f2b8c1e-7a4d-4e9b-9c2f-5d8a1b6e0f34",
    "name": null,
    "email": null,
    "phone": "919876543210",
    "signup_app": "mehndi_design",
    "apps": ["mehndi_design"]
  }
}
```

Send `code` as a **string**, because a number loses leading zeros (`"012345"`). The token lasts 30 days.

`id` is a UUID string. `name`, `email`, `phone` and `signup_app` can be `null`.

Possible errors: `otp_invalid`, `otp_too_many_attempts`, `blocked`, `method_disabled`

### GET /me

🔒 Returns the logged-in user.

```bash
curl "$BASE/me" -H "X-App-Key: $KEY" -H "Authorization: Bearer $TOKEN"
```

```json
{ "user": { "id": "3f2b8c1e-7a4d-4e9b-9c2f-5d8a1b6e0f34", "name": null, "email": null, "phone": "919876543210", "signup_app": "mehndi_design", "apps": ["mehndi_design"] } }
```

### PATCH /me

🔒 Changes the user's name (1 to 100 characters). Email and phone can't be changed here.

```bash
curl -X PATCH "$BASE/me" \
  -H "X-App-Key: $KEY" -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"Asha"}'
```

Returns the same shape as `GET /me`. Possible error: `invalid_name`

### DELETE /me

🔒 Deletes the user's account **in this app**. This can't be undone, so ask the user to confirm first.

```bash
curl -X DELETE "$BASE/me" -H "X-App-Key: $KEY" -H "Authorization: Bearer $TOKEN"
```

```json
{ "status": "deleted", "account_fully_deleted": true }
```

If the user still uses another of our apps, `account_fully_deleted` is `false`: they leave this app but keep their account in the others.

Google Play and the App Store expect apps with accounts to offer account deletion, so add this button to every app.

### DELETE /logout

🔒 Logs the user out of **all our apps on all devices**.

```bash
curl -X DELETE "$BASE/logout" -H "X-App-Key: $KEY" -H "Authorization: Bearer $TOKEN"
```

```json
{ "status": "logged_out" }
```

> **For a normal "Log out" button, don't call this.** Just delete the saved token from the phone. Use this endpoint for "Log out everywhere".

---

## 3. Errors

Every error from these endpoints looks like this:

```json
{ "error": { "code": "otp_cooldown", "message": "Please wait 42 seconds before asking for a new code.", "retry_after": 42 } }
```

Show `message` to the user and use `code` in your logic. `retry_after` (seconds) appears only on status 429.

| Status | `code` | Meaning | What the app should do |
|---|---|---|---|
| 401 | `unknown_app` | `X-App-Key` is missing or wrong, or the app is switched off | Check the key |
| 401 | `unauthorized` | Token is missing, expired or logged out | Delete the token, show login |
| 403 | `not_a_member` | User hasn't logged in to this app, or deleted their account here | Delete the token, show login |
| 403 | `blocked` | Admin blocked this user in this app | Show the message |
| 403 | `method_disabled` | This login method is off for this app | Call `/options` again |
| 422 | `invalid_method` | `method` isn't `email` or `whatsapp` | Fix the request |
| 422 | `invalid_email` | Not a valid email | Let the user correct it |
| 422 | `invalid_phone` | Not a valid phone number | Let the user correct it |
| 422 | `invalid_name` | Name is empty or too long | Let the user correct it |
| 422 | `otp_invalid` | Code is wrong, expired or already used | Let the user retry or resend |
| 422 | `otp_too_many_attempts` | 5 wrong tries | Ask for a new code |
| 429 | `otp_cooldown` | Resend requested within 60 seconds | Wait `retry_after` seconds |
| 429 | `otp_rate_limited` | Hourly limit reached | Try later |
| 429 | `too_many_requests` | Too many requests from this IP address (see limits below) | Wait for the `Retry-After` header's seconds |
| 502 | `delivery_failed` | The code couldn't be sent | Let the user retry |

**Limits:** 5 codes per hour for each email or phone, and 20 per hour for each IP address. Only the newest code works.

**Limits per IP address:** 120 requests a minute for each endpoint, and 30 code checks (`/otp/verify`) in 10 minutes. Testing on your own computer through `localhost` isn't limited.

---

## 4. Ready-made client

Copy this into your app as `sharedLogin.ts`. It works in React Native, Expo and web, and has no dependencies.

```ts
export type LoginMethod = "email" | "whatsapp";

export type User = {
  id: string; // UUID
  name: string | null;
  email: string | null;
  phone: string | null;
  signup_app: string | null;
  apps: string[];
};

export class LoginError extends Error {
  code: string;
  status: number;
  retryAfter?: number;

  constructor(code: string, message: string, status: number, retryAfter?: number) {
    super(message);
    this.code = code;
    this.status = status;
    this.retryAfter = retryAfter;
  }

  /** True when the saved token should be deleted and the login screen shown. */
  get needsLogin() {
    return this.code === "unauthorized" || this.code === "not_a_member";
  }
}

export function createSharedLogin(config: { baseUrl: string; appKey: string }) {
  async function call<T>(method: string, path: string, opts: { body?: object; token?: string } = {}): Promise<T> {
    const headers: Record<string, string> = { Accept: "application/json", "X-App-Key": config.appKey };
    if (opts.body) headers["Content-Type"] = "application/json";
    if (opts.token) headers["Authorization"] = `Bearer ${opts.token}`;

    let res: Response;
    try {
      res = await fetch(config.baseUrl + path, {
        method,
        headers,
        body: opts.body ? JSON.stringify(opts.body) : undefined,
      });
    } catch {
      throw new LoginError("network", "No internet connection. Please try again.", 0);
    }

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const e = data?.error;
      throw new LoginError(e?.code ?? "server_error", e?.message ?? "Something went wrong. Please try again.", res.status, e?.retry_after);
    }
    return data as T;
  }

  return {
    options: () =>
      call<{ app: string; name: string; logo_url: string | null; login_methods: LoginMethod[] }>("GET", "/options"),

    requestCode: (method: LoginMethod, identifier: string) =>
      call<{ status: "sent"; identifier: string; expires_in: number; resend_in: number }>("POST", "/otp/request", {
        body: { method, identifier },
      }),

    verifyCode: (method: LoginMethod, identifier: string, code: string) =>
      call<{ token: string; user: User }>("POST", "/otp/verify", { body: { method, identifier, code } }),

    me: (token: string) => call<{ user: User }>("GET", "/me", { token }),

    updateName: (token: string, name: string) => call<{ user: User }>("PATCH", "/me", { token, body: { name } }),

    deleteAccount: (token: string) =>
      call<{ status: "deleted"; account_fully_deleted: boolean }>("DELETE", "/me", { token }),

    logoutEverywhere: (token: string) => call<{ status: "logged_out" }>("DELETE", "/logout", { token }),
  };
}
```

**Using it in an Expo app** (run `npx expo install expo-secure-store` first):

```ts
import * as SecureStore from "expo-secure-store";
import { createSharedLogin, LoginError } from "./sharedLogin";

export const login = createSharedLogin({
  baseUrl: "https://YOUR-BACKEND-DOMAIN/api/v1/app_shared_login",
  appKey: "THIS-APP'S-KEY", // the only line that differs between apps
});

const TOKEN = "login_token";

// "Verify" button
export async function verify(method: "email" | "whatsapp", identifier: string, code: string) {
  const { token, user } = await login.verifyCode(method, identifier, code);
  await SecureStore.setItemAsync(TOKEN, token);
  return user;
}

// App start: returns the user, or null to show the login screen
export async function restoreLogin() {
  const token = await SecureStore.getItemAsync(TOKEN);
  if (!token) return null;
  try {
    return (await login.me(token)).user;
  } catch (e) {
    if (e instanceof LoginError && e.needsLogin) {
      await SecureStore.deleteItemAsync(TOKEN);
      return null;
    }
    throw e; // no internet or blocked: keep the token and show e.message
  }
}

// "Log out" button (this phone only)
export const logout = () => SecureStore.deleteItemAsync(TOKEN);
```

---

## 5. Login screen checklist

- [ ] Show only the buttons listed in `/options`
- [ ] Number keyboard for the code, 6 digits, kept as a string
- [ ] "Resend code" disabled for `resend_in` seconds
- [ ] "Change number/email" link on the code screen
- [ ] Show `error.message` when something fails
- [ ] Token saved in secure storage, not plain AsyncStorage
- [ ] "Log out" and "Delete account" in the app's settings

---

## 6. Testing on your computer

1. In `backend/`, run `bin/rails db:migrate`, then start the server.
2. Copy the app's key from `http://localhost:3000/admin` → **App Login Settings**, and switch on the methods you want to test.
3. Request a code. You don't need Brevo or AiSensy: when they aren't set up, the code is written to `backend/log/development.log` instead:

```bash
grep "OtpLogin" log/development.log | tail -1
# [OtpLogin][dev] WhatsApp OTP for +919876543210 (mehndi_design): 482913
```

On a real phone, replace `localhost` with your computer's IP address, and start Rails with `-b 0.0.0.0`.

---

## 7. Server setup

Run `bin/rails db:migrate` on the server, then set:

| Variable | For | Notes |
|---|---|---|
| `SMTP_USERNAME`, `SMTP_PASSWORD` | Email | From Brevo → SMTP & API |
| `MAIL_FROM` | Email | A sender address verified in Brevo |
| `AISENSY_API_KEY` | WhatsApp | From AiSensy |
| `AISENSY_CAMPAIGN_NAME` | WhatsApp | Live API campaign. Can also be set per app in the admin panel |
| `AISENSY_OTP_BUTTON` | WhatsApp | Set to `false` if your template has no Copy Code button |
| `DEVISE_JWT_SECRET_KEY` | Tokens | Optional. Changing it logs everyone out |

> **WhatsApp isn't confirmed yet.** Sending through a real AiSensy account is still untested. Send one real code before switching WhatsApp on for users.

Websites calling this API also need their domain added in `config/initializers/cors.rb`. Mobile apps don't.

---

## 8. Adding a new app

1. Add it to `APPS` in `app/models/concerns/app_source.rb` with the next unused number. Never change or reuse a number.

```ruby
mehndi_design: 3,
bhajan_player: 4
```

2. Deploy.
3. In **Admin → App Login Settings → New**, choose the app and its login methods.
4. Put the new key in the app.

---

## 9. Protecting other APIs

To make a new API require login, inherit from the shared base controller. It checks the app key, the token and whether the user is blocked.

```ruby
class Api::V1::Mehndi::DesignsController < Api::V1::AppSharedLogin::BaseController
  before_action :require_login!

  def index
    # login_user   → the logged-in User
    # current_app  → the calling app's settings
    render json: { hello: login_user.name }
  end
end
```

If an API belongs to only one app, also check `current_app.mehndi_design?`.

---

## 10. Code map

| What | Where (inside `backend/`) |
|---|---|
| Endpoints | `app/controllers/api/v1/app_shared_login/` |
| OTP rules, WhatsApp sending | `app/services/app_shared_login/` |
| Email | `app/mailers/otp_mailer.rb`, `app/views/otp_mailer/` |
| List of apps | `app/models/concerns/app_source.rb` |
| Database models | `app/models/`: `app_auth_setting.rb`, `app_user.rb`, `login_otp.rb`, `user.rb` |
| Admin pages | `app/admin/`: `app_auth_settings.rb`, `app_users.rb` |
| URLs | `config/routes.rb` |

### Good to know

- **Email and WhatsApp logins are separate accounts.** Someone who uses email once and WhatsApp another time becomes two users.
- **Deleting an account** doesn't remove data you store in tables of your own. Link those tables to `users` and clean them up there.
