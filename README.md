# PASA Coffee — Next.js 14 Production Starter

## Quickstart
```bash
pnpm i
cp .env.example .env
pnpm prisma migrate dev
pnpm prisma generate
pnpm seed
pnpm dev
```

Admin login uses `ADMIN_EMAIL`/`ADMIN_PASSWORD` from `.env` (seeded).

## Deploy to Vercel + Neon
1) Create a Neon Postgres DB and copy the connection string as `DATABASE_URL` in Vercel project env.
2) In Vercel envs set: `AUTH_SECRET`, `AUTH_URL`, `SMTP_*` or `RESEND_API_KEY`.
3) `prisma migrate deploy` on first deploy.

## Notes
- Images are expected under `/public/images/*` (add your own).
- Checkout sends an email to `Pasacoffeetrading@gmail.com` using SMTP, falls back to Resend if configured.
- Quiz issues single-use codes expiring in 7 days.
