# BookVerse - Nền tảng Thương mại Điện tử Sách

BookVerse là nền tảng thương mại điện tử sách Việt Nam với trải nghiệm đọc thử AI-powered, được xây dựng trên Next.js 14 với kiến trúc production-grade.

## 🚀 Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router, Server Components)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 3.4 + CSS Modules
- **Component Library:** shadcn/ui
- **Form Handling:** React Hook Form + Zod
- **State Management:** Zustand + TanStack Query
- **Animation:** Framer Motion
- **Icons:** Lucide React

### Backend
- **API:** Next.js Route Handlers + tRPC
- **Validation:** Zod (shared schemas)
- **Rate Limiting:** Upstash Ratelimit (Redis)
- **File Upload:** Uploadthing / Cloudinary
- **Email:** Resend / AWS SES
- **Search:** Meilisearch / PostgreSQL full-text
- **Cache:** Redis (Upstash)

### Database
- **Primary:** PostgreSQL 16
- **Cache:** Redis
- **ORM:** Prisma 5
- **Migration:** Prisma Migrate

### Auth
- **Provider:** NextAuth.js v5 (Auth.js)
- **Providers:** Email/Password, Google OAuth
- **Session:** JWT (stateless)
- **RBAC:** super_admin, admin, staff, customer

### Infrastructure
- **Hosting:** Vercel / Docker + VPS
- **CDN:** Cloudflare
- **Container:** Docker + Docker Compose
- **Reverse Proxy:** Nginx

### Monitoring
- **Error Tracking:** Sentry
- **Analytics:** Google Analytics 4 / Plausible
- **Uptime:** UptimeRobot
- **Logging:** Pino

### CI/CD
- **CI:** GitHub Actions
- **CD:** Vercel auto-deploy / Docker deploy
- **Testing:** Vitest (unit) + Playwright (E2E)

## 📋 Prerequisites

- Node.js 20+
- pnpm (recommended) or npm
- PostgreSQL 16+
- Redis (optional, for caching)

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-org/bookverse.git
cd bookverse
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration values. See [Environment Variables](#environment-variables) section for details.

### 4. Set up the database

```bash
# Generate Prisma client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Seed the database with sample data
pnpm prisma:seed
```

### 5. Start the development server

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check code formatting |
| `pnpm type-check` | Run TypeScript type checking |
| `pnpm test` | Run unit tests (Vitest) |
| `pnpm test:e2e` | Run E2E tests (Playwright) |
| `pnpm prisma:generate` | Generate Prisma client |
| `pnpm prisma:migrate` | Run database migrations |
| `pnpm prisma:studio` | Open Prisma Studio |
| `pnpm prisma:seed` | Seed database with sample data |

## 📁 Project Structure

```
bookverse/
├── .github/workflows/    # CI/CD pipeline
├── prisma/               # Database schema & migrations
│   ├── schema.prisma     # Prisma schema
│   ├── seed.ts           # Seed data
│   └── migrations/       # Migration files
├── public/               # Static assets
│   ├── images/
│   ├── icons/
│   ├── robots.txt
│   └── favicon.ico
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── (auth)/       # Authentication pages
│   │   ├── (store)/      # Public store pages
│   │   ├── (account)/    # Customer account pages
│   │   ├── admin/        # Admin dashboard pages
│   │   └── api/          # API routes
│   ├── server/           # Server-side code
│   │   ├── trpc/         # tRPC routers
│   │   └── services/     # Business logic services
│   ├── components/       # React components
│   │   ├── ui/           # Base UI components (shadcn)
│   │   ├── layout/       # Layout components
│   │   ├── product/      # Product components
│   │   ├── cart/         # Cart components
│   │   ├── checkout/     # Checkout components
│   │   ├── order/        # Order components
│   │   ├── admin/        # Admin components
│   │   ├── shared/       # Shared components
│   │   └── providers/    # Context providers
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility libraries
│   ├── stores/           # Zustand stores
│   ├── types/            # TypeScript type definitions
│   └── config/           # App configuration
├── tests/                # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docker-compose.yml    # Production Docker config
├── docker-compose.dev.yml # Development Docker config
├── Dockerfile            # Multi-stage Docker build
├── nginx.conf            # Nginx reverse proxy config
└── README.md
```

## 🔐 Environment Variables

See `.env.example` for all required environment variables. Key variables:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `NEXTAUTH_SECRET` | NextAuth.js secret (min 32 chars) |
| `NEXTAUTH_URL` | Application URL |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `RESEND_API_KEY` | Resend email API key |
| `UPLOADTHING_SECRET` | Uploadthing secret |
| `VNPAY_TMN_CODE` | VNPay merchant code |
| `VNPAY_HASH_SECRET` | VNPay hash secret |
| `SENTRY_DSN` | Sentry DSN for error tracking |

## 🐳 Docker Deployment

### Development

```bash
docker-compose -f docker-compose.dev.yml up
```

### Production

```bash
docker-compose up -d
```

This will start:
- Next.js application (port 3000)
- PostgreSQL database (port 5432)
- Redis cache (port 6379)
- Nginx reverse proxy (port 80/443)

## 🚢 Deployment Guide

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy!

### Docker + VPS

1. Build the Docker image:
   ```bash
   docker build -t bookverse:latest .
   ```

2. Push to container registry:
   ```bash
   docker tag bookverse:latest your-registry/bookverse:latest
   docker push your-registry/bookverse:latest
   ```

3. On VPS, pull and run:
   ```bash
   docker pull your-registry/bookverse:latest
   docker-compose up -d
   ```

## 🧪 Testing

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Run specific test file
pnpm test -- path/to/test.ts
```

## 📊 Sample Data

After running `pnpm prisma:seed`, the database will be populated with:

- **3 admin accounts** (1 super_admin, 2 admin)
- **10 staff accounts**
- **50 customer accounts**
- **20 categories** (3-level tree)
- **20 products** with images and variants
- **500 orders** (various statuses)
- **1000 reviews**
- **10 coupons**
- **5 banners**
- **10 blog posts**
- **Site settings**

### Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Super Admin | superadmin@bookverse.vn | Password123 |
| Admin | admin1@bookverse.vn | Password123 |
| Admin | admin2@bookverse.vn | Password123 |
| Staff | staff1@bookverse.vn | Password123 |
| Customer | customer1@gmail.com | Password123 |

## 🔒 Security

- Passwords hashed with bcrypt (cost factor 12)
- HTTP-only secure cookies with SameSite=Strict
- Rate limiting on auth endpoints
- Zod validation on all inputs
- CSRF protection
- CSP headers
- SQL injection prevention via Prisma
- XSS protection via React auto-escaping

## 📈 Performance

- Lighthouse score target: ≥ 90
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
- Bundle size < 200KB (gzipped)
- ISR for static pages
- Redis caching for API responses
- Image optimization with WebP/AVIF

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow ESLint and Prettier configurations
- Write TypeScript with strict mode
- Add tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

- Email: contact@bookverse.vn
- Hotline: 1900 1234
- Address: 123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh

---

Built with ❤️ by BookVerse Team"# truyennn" 
