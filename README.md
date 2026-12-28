# 🎓 MGMCOET Student Portal (Unofficial)

An all-in-one, full-stack student portal built for **MGM College of Engineering & Technology (Noida)**—combining personalized class timetables, self-logged attendance tracking, an academics hub with a custom lecture player, a crowdsourced E-Library, an anonymous confessions wall, and an **end-to-end encrypted (E2EE)** student community chat.

[![Live Demo](https://img.shields.io/badge/Live_Site-Vercel-2E5CE6?style=for-the-badge&logo=vercel&logoColor=white)](https://mgmcoet-unoffical-student-portal.vercel.app) [![Supabase](https://img.shields.io/badge/Backend-Supabase-1DA35F?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com) [![Web Crypto API](https://img.shields.io/badge/Security-E2EE_\(ECDH_P--256\)-6355E0?style=for-the-badge&logo=letsencrypt&logoColor=white)](#security--encryption-architecture) [![Cloudinary](https://img.shields.io/badge/Media-Cloudinary-0DA5C0?style=for-the-badge&logo=cloudinary&logoColor=white)](https://cloudinary.com)

---

## ✨ Key Features

### 📊 Personalized Dashboard (`dashboard.html`)

* **Class & Section Sync:** Select your year and section once to personalize your daily schedule and assignments across devices.
* **Live Class Indicator:** Automatically highlights the ongoing lecture (`LIVE NOW`) and shows your next scheduled period.
* **At-a-Glance Widgets:** Attendance overview ring, upcoming assignments, and quick links (AKTU ERP, PYQ Bank, Support).

### 🔐 End-to-End Encrypted Community Chat (`community.html`)

* **Zero-Knowledge Encryption:** 1:1 and group chats encrypted client-side using **ECDH (P-256)** key exchange and **AES-GCM (256-bit)** via the browser's native Web Crypto API.
* **Secure Key Storage & Recovery:** Non-extractable private keys stored in **IndexedDB**, backed up with a **PBKDF2 (310,000 iterations)** Security Keyword wrap plus a downloadable `MGMCOET-Recovery-Codes.json` file (`change_keyword.html`).
* **Rich Messaging:** Typing indicators, read receipts, message replies, emoji reactions, edit/unsend, media attachments (up to 100 MB), and group QR code invites with admin approval.
* **Smart 24h Archiving:** Automatically archives older encrypted messages to Cloudinary after 24 hours while keeping the latest 10 messages live for fast loading.

### 📚 Academics Hub & Custom Lecture Player (`acadmics.html`)

* **Organized Courseware:** Subject-wise chapters, notes, assignments with deadline tracking, lab manuals, PYQs, and class notices.
* **Custom HTML5 Video Player:** Supports multi-quality switching, playback speed control (`0.5x`–`2x`), keyboard shortcuts (`Space`, `J/K/L`, `F`, `M`), fullscreen landscape lock, and automatic timestamp resume (`Continue Learning`).
* **In-App Document Viewer:** Preview PDFs and Office files directly inside the portal without leaving the page.

### 📅 Self-Logged Attendance Tracker (`attendence.html`)

* **75% Threshold Calculator:** Live attendance percentage ring showing total classes, attended, missed, and exact classes needed to stay above 75%.
* **Interactive Calendar & Daily Logger:** Mark Present/Absent for today's scheduled periods or log/edit past dates from the monthly calendar.

### 📖 Crowdsourced E-Library (`elibrary.html`)

* **Browse & Filter:** Search textbooks, student notes, syllabus PDFs, and PYQs by category.
* **Moderated Uploads:** Authenticated students can contribute files (up to 100 MB) via signed Cloudinary uploads, routed through an admin approval pipeline before going public.

### 🎭 Anonymous Confessions Wall (`confession.html`)

* **100% Anonymous Posting:** Share posts tagged under *Crush*, *Rant*, *Funny*, or *Faculty* with optional image/video attachments (up to 50 MB).
* **Community Interactions:** Upvote, comment anonymously, share direct post links, report posts, and delete your own posts/comments securely via Edge Functions.

### ⚙️ Settings, Push & Security (`4d9e7b2c.js`, `6c3f8b20.js`)

* **Personalization:** Dark mode persistence, compact view toggle, default landing page selection, and profile/avatar management.
* **Background Web Push:** VAPID-based browser push notifications for attendance, community, and academic alerts.
* **Session Guard:** DevTools shortcut detection that clears active local/session auth tokens and redirects to a security notice (`developer-mode.html`).

---

## 🏗️ Architecture Flow

```text
┌──────────────────────────────────────────────────────────────────────┐
│                   Frontend (HTML5 / CSS3 / ES Modules)               │
│   Dashboard • Academics • Attendance • E2EE Chat • E-Library • Wall  │
│        Web Crypto API (ECDH P-256 / AES-GCM)  •  IndexedDB           │
└───────────────────────────────┬──────────────────────────────────────┘
                                │
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         Supabase Backend                             │
│   Auth • PostgreSQL (RLS) • Realtime Channels • Edge Functions       │
│   (cloudinary-signature, elibrary-resources, admin-moderation,       │
│    profile-media, portal-push)                                       │
└───────────────┬───────────────────────────────────┬──────────────────┘
                │                                   │
                ▼                                   ▼
┌───────────────────────────────┐   ┌──────────────────────────────────┐
│          Cloudinary           │   │       Web Push (VAPID)           │
│  Signed Media Uploads (100MB) │   │   Service Worker Background      │
│  & 24h Encrypted Chat Archive │   │   Device Notifications           │
└───────────────────────────────┘   └──────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Custom Properties, Glassmorphism, Responsive Grid), Vanilla JavaScript (ES Modules) |
| **Backend & Database** | Supabase (Authentication, PostgreSQL with Row-Level Security, Realtime, Edge Functions) |
| **Cryptography & Storage** | Web Crypto API (`ECDH P-256`, `AES-GCM 256`, `PBKDF2-SHA256`), IndexedDB, LocalStorage |
| **Media & Archiving** | Cloudinary (Authenticated Signed Uploads via Edge Functions) |
| **Notifications & Extras** | Web Push API (VAPID), Font Awesome 6, Google Fonts (`Sora`, `Inter`, `JetBrains Mono`), `qrcode.js` |

---

## 📁 Project Structure

```text
├── dashboard.html          # Main student dashboard (timetable, attendance ring, assignments)
├── acadmics.html           # Academics hub, custom video player & in-app document viewer
├── attendence.html         # Personal attendance tracker & interactive calendar
├── community.html          # End-to-end encrypted 1:1 & group chat interface
├── confession.html         # Anonymous confessions wall with media & comments
├── elibrary.html           # Crowdsourced E-Library with search & upload modal
├── change_keyword.html     # E2EE security keyword rotation & Recovery Codes restore
├── developer-mode.html     # Security notice page for DevTools guard
├── 0b6d2e5a.js             # Dashboard & Attendance state, class picker & Supabase sync
├── 1e9a4c63.js             # E-Library listing, signed uploads & viewer logic
├── 2d7f9a4b.js             # Shared Edge Function error parser & Cloudinary XHR uploader
├── 3f0a6d92.js             # E2EE Web Crypto module (ECDH, AES-GCM, PBKDF2, IndexedDB)
├── 4d9e7b2c.js             # Settings, dark mode, avatar & Web Push subscription manager
├── 5b9d3c21.js             # Chat pagination, 100 MB limit & 24h archive constants
├── 6c3f8b20.js             # DevTools guard bootstrapper
└── 4a8f2d1c.js             # Security notice flag cleanup
```

---

## 🚀 Getting Started

### Prerequisites

* A [Supabase](https://supabase.com) project
* A [Cloudinary](https://cloudinary.com) account (with upload presets configured)
* A static file server (e.g., VS Code Live Server, Vite, or Vercel)

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/priyansh3161/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Configure Supabase**

   * Run the SQL schema files in the Supabase SQL Editor:
     * `schema_class_schedule_attendance.sql`
     * `schema_set_student_class_preference.sql`
     * `schema_routine_display_directory.sql`
     * `schema_academics_content.sql`
     * `confession_schema.sql`
     * `schema_web_push.sql`
   * Deploy the Supabase Edge Functions (`cloudinary-signature`, `elibrary-resources`, `admin-moderation`, `profile-media`, `portal-push`) and set your Cloudinary API secrets & VAPID keys as Supabase secrets.

3. **Update Public Config**

   * Add your public Supabase URL, anon key, Cloudinary cloud name, and VAPID public key in the client config modules. *(Never expose `service_role` keys or Cloudinary API secrets in frontend code.)*

4. **Run Locally**

   * Serve the directory with any local HTTP server (required for ES Modules and Service Workers):

     ```bash
     npx serve .
     ```

---

## ⚠️ Disclaimer

This is an **unofficial, student-built portal** created for MGMCOET students. Attendance records are self-logged and not synced with the official college ERP.

---

## 👤 Author

**Priyansh Kumar**

* Live Portal: [mgmcoet-unoffical-student-portal.vercel.app](https://mgmcoet-unoffical-student-portal.vercel.app)
* GitHub: [@priyansh3161](https://github.com/priyansh3161)
