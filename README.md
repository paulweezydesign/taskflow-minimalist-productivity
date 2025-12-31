# Taskflow Minimalist

[![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/paulweezydesign/taskflow-minimalist-productivity)]

A production-ready full-stack application template built on Cloudflare Workers. Features a modern React frontend with shadcn/ui components, TypeScript, Tailwind CSS, server-side routing with Hono, and seamless integration for rapid development and deployment.

## ✨ Features

- **Full-Stack Architecture**: Cloudflare Workers backend with Hono routing and React SPA frontend
- **Modern UI**: shadcn/ui component library with Tailwind CSS, dark mode support, and responsive design
- **State Management**: TanStack Query for data fetching, Zustand for client state
- **Developer Experience**: Hot reload, TypeScript, Vite bundling, ESLint, error boundaries
- **Layouts & Components**: Sidebar layout, theme toggle, toast notifications, modals, forms
- **Serverless Ready**: KV storage support, CORS handling, API health checks, client error reporting
- **Production Optimized**: Code splitting, tree shaking, CSS purging, Workers compatibility

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide icons, Framer Motion
- **Backend**: Cloudflare Workers, Hono, TypeScript
- **Data & State**: TanStack Query, React Router, Zod validation, Immer
- **UI Utilities**: class-variance-authority, Headless UI, Radix UI primitives
- **Dev Tools**: Bun, ESLint, Wrangler

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) v1.0+ (package manager)
- [Cloudflare Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/)
- Node.js 18+ (for some dev dependencies)

### Installation

1. Clone or download the repository
2. Install dependencies:

```bash
bun install
```

3. Generate Worker types (if needed):

```bash
bun run cf-typegen
```

### Development

Start the development server:

```bash
bun run dev
```

- Frontend: http://localhost:3000 (Vite dev server)
- Backend: API routes available at `/api/*`

### Build for Production

```bash
bun run build
```

Outputs optimized assets to `dist/` for deployment.

## 📚 Usage

### Frontend Development

- Edit pages in `src/pages/`
- Add components in `src/components/`
- Use shadcn/ui components (pre-installed)
- API calls: Use TanStack Query with `src/lib/errorReporter.ts` for automatic error reporting
- Layouts: Wrap pages with `AppLayout` from `src/components/layout/AppLayout.tsx`

**Example API Integration**:

```tsx
// In a React component
import { useQuery } from '@tanstack/react-query';

const { data } = useQuery({
  queryKey: ['test'],
  queryFn: () => fetch('/api/test').then(res => res.json()),
});
```

### Backend Development (Worker Routes)

- Add custom API routes in `worker/userRoutes.ts`
- Core utilities and error handling in `worker/index.ts` (do not modify)
- Supports CORS, logging, health checks out-of-the-box

**Example Route** (already included):

```
GET /api/test → { success: true, data: { name: 'this works' } }
```

### Environment Variables

Configure via `wrangler.toml` or Cloudflare dashboard:
- No required vars for basic setup

## ☁️ Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

- Builds frontend assets automatically
- Deploys Worker with SPA asset handling
- Custom domain support via Cloudflare dashboard

[![Deploy to Cloudflare][![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/paulweezydesign/taskflow-minimalist-productivity)]

### Production Tips

- Enable Workers Observability in `wrangler.toml`
- Use Cloudflare KV/DO for storage (extend `Env` interface in `worker/core-utils.ts`)
- Minify assets: Enabled by default in build
- Analytics: Integrate Cloudflare Web Analytics

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`bun run dev`)
3. Commit changes (`git commit -m 'feat: ...'`)
4. Push and open a PR

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙌 Support

Built with ❤️ for Cloudflare Workers. Questions? [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/) or open an issue.