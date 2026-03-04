# 🚀 Startup Cell Web
Official Website of the College Start-Up Cell. Built to manage events, workshops, startup ideas, and showcase our 3D-interactive campus initiatives.

---

## 🛠 Tech Stack
- **Framework:** Next.js (App Router) + TSX
- **Database:** PostgreSQL (via Prisma ORM)
- **Caching & Key-Value:** Redis
- **Authentication:** Firebase
- **Storage:** Cloudinary / AWS S3
- **3D Interactive:** Three.js
- **3D Modeling:** Gimpart

---

## 📋 Prerequisites
Before you begin, ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v18 or higher)
* [pnpm](https://pnpm.io/) (v9.x) - **Strictly required**. Do not use `npm` or `yarn`.
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for local database)

---

## 💻 Local Development Setup

### 1. Install Dependencies
Clone the repository and install the required packages. *(Note: Our `preinstall` script will actively block `npm` or `yarn` to prevent lockfile conflicts).*

```bash
pnpm install
```

### 2. Environment Variables
Create a .env file in the root directory and add your local database connection string:

```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/startupcelldb?schema=public"
```

### 3. Database Setup
Make sure Docker is running on your machine, then execute the following commands to spin up PostgreSQL and seed the database:

```bash
# Start the local PostgreSQL container
docker compose up -d

# Run migrations to build the database tables
pnpm run db:migrate --name init

# Seed the database with initial dummy data and users
pnpm run db:seed

# (Optional) Open Prisma Studio to view the data visually in your browser
pnpm run db:studio
```


### 4. Code Quality & Type Checking
Before committing your code or opening a Pull Request, ensure there are no TypeScript errors.

```bash
pnpm run typecheck
```

### 5. Start the Development Server
Fire up the frontend:

```bash
pnpm run dev
```

Navigate to http://localhost:3000 to see the application running.

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm run dev` | Starts the Next.js local development server. |
| `pnpm run typecheck` | Runs the TypeScript compiler to catch errors without building. |
| `pnpm run db:generate` | Generates the Prisma Client (run this if you pull schema changes). |
| `pnpm run db:migrate` | Applies your `schema.prisma` changes to the local database. |
| `pnpm run db:push` | Pushes schema state directly to the DB without migration history. |
| `pnpm run db:seed` | Populates the database using `prisma/seed.ts`. |
| `pnpm run db:reset` | Drops the database, applies all migrations, and re-runs the seed. |
| `pnpm run db:studio` | Opens the Prisma GUI to explore your database tables. |