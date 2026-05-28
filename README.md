# ExplainMyCode AI

AI architecture intelligence and repository validation for modern AI-generated codebases.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- TailwindCSS, shadcn-style UI, Framer Motion, GSAP
- Zustand, React Query, React Hook Form-ready forms, Zod
- Next.js API routes, Prisma ORM, PostgreSQL
- Optional Clerk auth, AWS S3 storage, OpenAI, and Anthropic provider abstraction

## Local Development

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run dev
```

The app runs without external keys in deterministic demo mode. Add `DATABASE_URL`, Clerk keys, and AI provider keys for production integrations.

## API Routes

- `POST /api/repositories/analyze` accepts a GitHub URL JSON body or multipart ZIP upload.
- `GET /api/repositories/demo` returns the built-in demo analysis.
- `POST /api/chat` returns repo-aware AI chat responses.
- `POST /api/readme` generates architecture-aware README markdown.
- `POST /api/upload` validates local ZIP uploads.

When S3 environment variables are configured, `/api/upload` also returns a short-lived signed upload URL.

## Deploy

Deploy on Vercel with Neon PostgreSQL. Set the environment variables from `.env.example`, then run Prisma migrations against Neon.
