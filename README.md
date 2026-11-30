# Zlata Agro — Next.js static migration

Staging migration. Original JSX/Tailwind components preserved; public pages are Next.js SSG (Pages Router, output export). Cloudflare Pages Functions provide protected CRUD, uploads, leads, and runtime data. No GitHub Actions.

## Build

```sh
npm install
npm test
npm run build
```

Initial static snapshot: 60 public products, 776 gallery image references. Original URLs preserved; originals currently hosted externally until media import is verified. Cloudflare Pages native Git build: command `npm run build`, output `out`, Node 22. D1 binding DB and R2 binding MEDIA required. Configure secrets ADMIN_PASSWORD, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID and optional CATALOG_DEPLOY_HOOK; set build-time CATALOG_API_URL after first successful deployment to the live /api/products?limit=10000 endpoint. Keep credentials out of Git. AI binding AI for product extraction. A runtime fallback supports newly created products until the next static build. Do not switch the production domain until visual/data/admin/lead regression checks pass.
