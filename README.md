## Modern JS Boilerplate (Next.js 15, TS, Drizzle, NextAuth, Tailwind, Query)

What you get:

- Next.js 15 (App Router) + TypeScript
- Auth: NextAuth (Credentials + JWT), Login/Register/Reset
- RBAC: Admin/User, protected `dashboard`, admin gate on `/admin`
- Database: PostgreSQL with Drizzle ORM
- Migrations: Drizzle Kit config + initial SQL
- UI: Tailwind CSS (with shadcn-compatible tokens), minimal components
- State/Data: TanStack Query provider
- Seeder: Default admin user

### Quickstart

1) Copy `.env.example` to `.env` and set values (DATABASE_URL, NEXTAUTH_SECRET).

2) Install deps (npm/pnpm/yarn):

```bash
npm install
```

3) Apply initial migration (choose one):

- Using SQL directly:

```bash
psql "$DATABASE_URL" -f drizzle/0000_init.sql
```

- Or via drizzle-kit (configured):

```bash
npx drizzle-kit generate && npx drizzle-kit push
```

4) Seed default admin:

```bash
npm run seed
```

5) Start dev server:

```bash
npm run dev
```

### Auth flows

- Register: `POST /api/auth/register` (email, name, password)
- Login: Credentials via NextAuth `/api/auth/[...nextauth]`
- Request reset: `POST /api/auth/request-password-reset` (email)
- Reset: `POST /api/auth/reset-password` (token, password)

Email sending uses SMTP env if provided; otherwise logs the reset URL to console.

### RBAC

- `users.role` enum: `ADMIN` or `USER` (default)
- `/dashboard` protected via middleware
- `/admin` protected via middleware and server-side role check

### Drizzle

- Schema: `src/db/schema.ts`
- Config: `drizzle.config.ts`
- Migrations output: `drizzle/`

### Deploy (Coolify on Linode)

- Build cmd: `npm run build`
- Start cmd: `npm run start`
- Env: `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, SMTP vars
- Run migration/seed in a one-off job before first start

### Notes

- This boilerplate uses NextAuth v5 with JWT sessions and a custom `Credentials` provider.
- If you plan to add OAuth, consider adding the Drizzle Adapter and tables for accounts/sessions.

