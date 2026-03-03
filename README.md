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

# 1. Start PostgreSQL (via Docker or local)
docker compose up -d
# 2. Run migrations
npx prisma migrate dev --name init
# 3. Seed the database
npx prisma db seed
# 4. Explore data visually
npx prisma studio