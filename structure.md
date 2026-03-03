├── .github/                # CI/CD pipelines and workflows
├── docker/                 # docker-compose.yml for local Postgres & Redis
├── prisma/                 # schema.prisma and database migrations
├── public/                 # Static assets (images, fonts, favicons)
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── (auth)/         # Route group for login/register pages
│   │   ├── api/            # Route Handlers (REST endpoints / webhooks)
│   │   ├── dashboard/      # Protected application routes
│   │   ├── layout.tsx      # Root layout (providers go here)
│   │   └── page.tsx        # Landing page
│   │
│   ├── actions/            # Next.js Server Actions (handle mutations here)
│   │   ├── user.ts         # e.g., update user profile
│   │   └── upload.ts       # e.g., get S3 presigned URLs
│   │
│   ├── components/         # Reusable React components
│   │   ├── ui/             # Dumb/UI components (buttons, inputs, shadcn/ui)
│   │   ├── forms/          # Form components and validation schemas
│   │   └── layout/         # Navbars, footers, sidebars
│   │
│   ├── lib/                # 3rd-party Service Configurations
│   │   ├── db.ts           # Prisma client instantiation (Postgres)
│   │   ├── redis.ts        # Redis client setup (ioredis or @upstash/redis)
│   │   ├── firebase.ts     # Firebase initialization (Auth/Firestore)
│   │   └── storage.ts      # AWS S3 (aws-sdk) or Cloudinary config
│   │
│   ├── types/              # Global TypeScript types and interfaces
│   │   └── index.d.ts      
│   │
│   ├── hooks/              # Custom React hooks (e.g., useAuth, useUpload)
│   │
│   └── utils/              # Helper functions (formatting, constants)
│
├── .env                    # Environment variables (DB URLs, API keys)
├── .eslintrc.json          # Linting rules
├── .prettierrc             # Formatting rules
├── next.config.ts          # Next.js configuration
├── package.json
└── tsconfig.json           # TypeScript configuration