# Navlogo Configurator (Laravel + Sail + Inertia + Vue)

A small Laravel 12 application using Sail, Inertia, Vue 3, and Tailwind CSS.
Anonymous users are identified via cookies and can create Origin → Destination mappings.

---

## 🚀 Requirements

- Docker + Docker Compose
- Node.js + npm (for frontend build)
- Composer (only needed for local dependency install)

---

## 🧱 Installation

### 1. Install dependencies

```bash
composer install
npm install
```

### 2. Setup environment

```bash
cp .env.example .env
php artisan key:generate
```

If using Sail for all commands:

```bash
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
```

---

## 🐳 Start Laravel Sail

```bash
./vendor/bin/sail up -d
```

This will boot the application, database, and supporting containers.

---

## 🗄 Database Setup

Run migration:

```bash
./vendor/bin/sail artisan migrate
```

or recreate everything with seeders:

```bash
./vendor/bin/sail artisan migrate:fresh --seed
```

This creates:

| Table            | Purpose                                 |
| ---------------- | --------------------------------------- |
| `origins`        | Origin options                          |
| `destinations`   | Destination options                     |
| `guest_sessions` | Anonymous users tracked via cookie      |
| `configurations` | Origin → Destination saved combinations |

---

## 🎨 Frontend Development

Run Vite dev server inside Sail:

```bash
./vendor/bin/sail npm install
./vendor/bin/sail npm run dev -- --host 0.0.0.0
```

Alternatively run frontend locally:

```bash
npm run dev
```

---

## 🌍 Access the App

Visit:

```
http://localhost
```

Each browser/private window will have its own persistent anonymous session.

---

## 🧰 Helpful Sail Commands

| Action              | Command                            |
| ------------------- | ---------------------------------- |
| Stop containers     | `./vendor/bin/sail down`           |
| View logs           | `./vendor/bin/sail logs -f`        |
| Run artisan command | `./vendor/bin/sail artisan <cmd>`  |
| Run tinker          | `./vendor/bin/sail artisan tinker` |

---

## 📄 License

MIT — free to use and modify.

---
