# Mandirpedia & AKCatalyst Project Documentation

## Overview
This repository (`mandirpedia`) combines a **Next.js 16 (React 19) Frontend** and a **Ruby on Rails 8 API Backend** into a unified production deployment hosted on VPS (`147.93.103.233`) under `mandirpedia.com`.

---

## 1. Why Local vs. Production Behavior Differs

### Local Development Environment (`http://localhost:3001`)
* **Execution:** Runs via `npm run dev` (`next dev`) on Port `3001`.
* **API Routing:** Local `.env.local` sets `NEXT_PUBLIC_API_URL=http://localhost:3000`. Next.js makes direct CORS requests to the Rails server running on Port `3000`.
* **Rendering:** Next.js dynamically renders pages server-side and client-side with full React hot-reloading (`Turbopack`).

### Production Environment (`https://mandirpedia.com`)
* **Execution:** Built inside Docker via Multi-Stage build.
* **Build Process:** 
  1. Node.js stage runs `npm run build` with `output: "export"`.
  2. Static HTML/JS/CSS assets from `frontend/out/` are copied directly into `/rails/public/`.
  3. Rails precompiles assets (`dartsass:build` & `assets:precompile`).
* **Serving:** **Thruster** (Puma proxy) directly serves static exported HTML/JS files (`index.html`, `panchang.html`, etc.) for root domain requests, and routes `/api/*` to Rails controllers.
* **Why it may look different initially:** Browsers and CDNs (Cloudflare) aggressively cache static HTML files. Clearing browser cache (`Ctrl + Shift + R`) or opening an Incognito window displays the latest deployed version immediately.

---

## 2. All Pages & Routes Map

### Next.js Frontend Routes (`frontend/src/app`)

| Route Path | Description | Data Source |
| :--- | :--- | :--- |
| `/` | Homepage / Panchang Dashboard | `GET /api/v1/panchang?city=...` |
| `/panchang` | Detailed Panchang (Tithi, Nakshatra, Yoga, Karana, Sun/Moon) | `GET /api/v1/panchang` |
| `/chogadhiya` | Day & Night Chogadhiya Muhurta Slots | `GET /api/v1/panchang` |
| `/hora` | 24-Hour Planetary Hora Timings | `GET /api/v1/panchang` |
| `/rahukaal` | Inauspicious Timings (Rahu Kaal, Yamaganda, Gulika) | `GET /api/v1/panchang` |
| `/rashifal` | Bilingual Horoscope & Zodiac Predictions | Static + API |
| `/chalisa` | Collection of Sacred Chalisas | Static + Blog links |
| `/dashboard` | User Panchang Overview | Internal State / API |
| `/login` | User Sign In | `POST /api/v1/login` |
| `/signup` | User Sign Up | `POST /api/v1/signup` |

### Rails Backend & Admin Routes (`config/routes.rb`)

| Route Path | Description | Access |
| :--- | :--- | :--- |
| `/admin` | **ActiveAdmin Dashboard** | Super Admin / Admin Users |
| `/admin/login` | ActiveAdmin Devise Sign In | Public |
| `/api/v1/panchang` | Panchang Data Proxy (Bilingual EN/HI, cached 1h) | Public API |
| `/api/v1/cities` | Supported Cities List (cached 24h) | Public API |
| `/api/v1/login` | Devise JWT User Authentication | Public API |
| `/api/v1/signup` | Devise JWT User Registration | Public API |
| `/up` | Rails Health Check Endpoint | Load Balancer |

---

## 3. AKCatalyst Projects Summary

| Domain | Repository / Location | Technology | Status |
| :--- | :--- | :--- | :--- |
| `mandirpedia.com` | `akcatalyst/mandirpedia` | Next.js 16 + Rails 8 + Kamal | Deployed on `147.93.103.233` |
| `akcatalyst.com` | `ak/akcatalyst-frontend` | Next.js 15 + Tailwind CSS (Desgy Template) | Prepared & Ready for Deployment |

---

## 4. Admin Panel Access Details

* **Production URL:** [https://mandirpedia.com/admin](https://mandirpedia.com/admin)
* **Local URL:** [http://localhost:3000/admin](http://localhost:3000/admin)
* **Default Local Credentials:**
  * **Email:** `admin@example.com`
  * **Password:** `password`
