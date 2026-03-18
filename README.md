# ProAgency SaaS CRM

Production-oriented multi-tenant CRM SaaS with billing + automation.

## Apps
- `client`: Landing page + main CRM app (Next.js App Router)
- `admin`: Internal admin panel (Next.js)
- `webhooks`: Dedicated webhook endpoints for Stripe + Razorpay (Next.js)

## Packages
- `server`: MongoDB (Mongoose) + auth primitives + models
- `billing`: plans/entitlements + Stripe/Razorpay helpers + webhook processors
- `automation`: rule engine + WhatsApp (Twilio) + email actions
- `emails`: Resend email sender
- `config`: Zod env schema + loader

## Local development

### 1) Start MongoDB (Docker)

```bash
docker compose up -d
```

### 2) Configure environment

Copy `.env.example` to `.env` and fill at least:
- `MONGODB_URI`
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`

Optional but recommended:
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
- `RAZORPAY_*`
- `GOOGLE_*`
- `ADMIN_API_KEY`

### 3) Install deps

```bash
npm install
```

### 4) Seed billing plans

```bash
npm run seed:plans -w @proagency/scripts
```

### 5) Run apps

In separate terminals:

```bash
npm run dev -w @proagency/client
```

```bash
npm run dev -w @proagency/admin -- -p 3001
```

```bash
npm run dev -w @proagency/webhooks -- -p 3002
```

## Key endpoints

### Client app
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/refresh`, `POST /api/auth/logout`
- CRM: `GET/POST /api/leads`, `GET/POST /api/clients`, `GET/POST /api/deals`, `GET/POST /api/activities`
- Billing: `GET /api/billing/plans`, `POST /api/billing/checkout/stripe`, `POST /api/billing/checkout/razorpay`, `GET /api/billing/history`
- Automation: `GET/POST /api/automation/rules`, `POST /api/automation/run`

### Webhooks app
- Stripe: `POST /api/webhooks/stripe`
- Razorpay: `POST /api/webhooks/razorpay`

## Deployment

### Vercel (recommended for `client` + `admin`)
- Create **two Vercel projects** pointing at `client/` and `admin/`
- Set env vars in Vercel dashboard (same keys as `.env.example`)
- Ensure `MONGODB_URI` points to a managed MongoDB (Atlas recommended)

### Webhooks (recommended as separate deployment)
Webhooks should be deployed independently so you can:\n- use strict signature verification\n- isolate retries\n- set separate scaling limits\n\nOptions:\n- Vercel project pointing at `webhooks/`\n- AWS-compatible container on ECS/Fargate (Next.js standalone build)\n\n## Production best practices checklist
- Use **long random JWT secrets** (>= 32 chars) and rotate on incident.
- Enforce `NODE_ENV=production` to enable secure cookies.
- Keep webhook secrets separate; verify signatures on every request.
- Store secrets in a secret manager (Vercel env vars / AWS Secrets Manager).
- Add monitoring: request logs, webhook delivery failures, payment reconciliation.\n+
