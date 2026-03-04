# startupcellweb
Official Website of Start-Up Cell

## Tech Stack
- NextJS + TSX
- PostgreSQL
- Redis
- Firebase
- Three.js
- Cloudinary/s3 buckets
- Gimpart (3D modelling)

Run DB

# 1. Start the local PostgreSQL container
`docker compose up -d`

# 2. Run migrations to build the database tables
`pnpm run db:migrate --name init`

# 3. Seed the database with initial dummy data and users
`pnpm run db:seed`

# 4. (Optional) Open Prisma Studio to view the data visually
`pnpm run db:studio`

Typecheck

`pnpm run typecheck`

Run development server

`pnpm run dev`

Scripts

`pnpm run db:generate` - Generates the Prisma Client (run this if you pull new schema changes from GitHub).

`pnpm run db:migrate` - Applies your schema changes to the local database.

`pnpm run db:push` - Pushes schema state directly to the database without generating a migration history (useful for quick local prototyping).

`pnpm run db:seed` - Populates the database using prisma/seed.ts.

`pnpm run db:reset` - Drops the database, applies all migrations, and re-runs the seed script.

`pnpm run typecheck` - Runs the TypeScript compiler to catch type errors without building the app.
