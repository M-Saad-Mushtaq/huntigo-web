# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Essential Commands
```bash
# Install dependencies (using npm or bun)
npm install
# or
bun install

# Start development server (port 8080)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Build for development mode
npm run build:dev
```

### Testing
Currently no test framework is configured. When implementing tests, consider adding Vitest or Jest with React Testing Library.

## Architecture Overview

### Tech Stack
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** with custom design system
- **Shadcn/ui** component library
- **React Router v6** for routing
- **React Query** (TanStack Query) for server state
- **React Hook Form** + **Zod** for form handling
- **Framer Motion** for animations

### Project Structure
```
src/
├── components/
│   ├── layout/      # Core layout (Navbar, Hero, Footer)
│   ├── sections/    # Landing page sections
│   ├── dashboard/   # Dashboard components
│   ├── ui/          # Shadcn/ui base components
│   └── custom-ui/   # Custom UI showcase
├── pages/           # Route pages
├── hooks/           # Custom React hooks
├── lib/             # Utilities and helpers
└── App.tsx          # Main routing setup
```

### Key Patterns

#### Component Imports
Use clean index exports:
```typescript
// Good
import { Navbar, Hero } from "@/components/layout";
import { Dashboard } from "@/components/dashboard";

// Avoid
import Navbar from "@/components/layout/Navbar";
```

#### TypeScript Path Aliases
- `@/` maps to `./src/`
- Always use absolute imports with `@/`

#### Styling Approach
- Tailwind CSS utilities first
- Custom CSS variables for theming
- Glassmorphic design with backdrop-blur
- Mesh gradients using orange/blue combinations

### Design System

#### Color Palette
- **Primary**: Orange-based "pulse" colors
- **Gradients**: 10 mesh gradient variations
- **Rarity Tiers**: 8-level system from Common to Supreme
- **Dark Mode**: CSS variables configured

#### Typography
- Font: Brockmann (custom font)
- Responsive text scales using Tailwind

### Dashboard Architecture

The dashboard follows a hierarchical structure:
1. **Merchants** → Top-level entities
2. **Brands** → Belong to merchants
3. **Coupons** → Created by brands (8 rarity tiers)
4. **Treasures** → AR collectibles linked to coupons
5. **Campaigns** → Marketing campaigns with locations

### State Management
- **React Query** for server data
- Local state with React hooks
- Form state with React Hook Form

### Routing Structure
```
/                       # Landing page
/dashboard              # Main dashboard
/dashboard/overview     # Dashboard home
/dashboard/merchants    # Merchant management
/dashboard/brands       # Brand management
/dashboard/coupons      # Coupon system
/dashboard/treasures    # AR treasures
/dashboard/campaigns    # Campaign wizard
/dashboard/analytics    # Analytics dashboard
/dashboard/locations    # Location management
/dashboard/settings     # User settings
```

## Code Style Guidelines

### React Components
- Functional components with TypeScript
- Use hooks for state and effects
- Implement proper TypeScript types
- Follow existing component patterns

### File Naming
- Components: PascalCase (e.g., `Dashboard.tsx`)
- Utilities: camelCase (e.g., `formatDate.ts`)
- Types: PascalCase with `.types.ts` extension

### Error Handling
- Use try-catch blocks for async operations
- Display user-friendly error messages
- Log errors appropriately

## Development Workflow

### Before Making Changes
1. Run `npm run lint` to check code quality
2. Review related components for patterns
3. Check design system documentation in `/docs`

### After Making Changes
1. Ensure no TypeScript errors
2. Run `npm run lint` to verify code quality
3. Test UI components in different viewports
4. Verify dark mode compatibility

### Common Tasks

#### Adding a New Dashboard Page
1. Create component in `src/pages/dashboard/`
2. Add route in `src/App.tsx`
3. Update navigation in dashboard layout
4. Follow existing dashboard page patterns

#### Creating New Components
1. Place in appropriate directory under `src/components/`
2. Create index export if needed
3. Use TypeScript interfaces for props
4. Follow existing styling patterns

#### Working with Forms
1. Use React Hook Form with Zod validation
2. Implement proper error handling
3. Follow existing form patterns in dashboard

## Important Notes

### Current Limitations
- No test framework configured yet
- No API integration (Phase 2)
- Mobile development pending (Phase 2)

### Future Considerations
- API endpoints will follow RESTful patterns
- Authentication will be added in Phase 2
- Real-time features via WebSockets planned

### Documentation
- Main docs in `/docs` directory
- Update `TASKS_REACT_WEB.md` when completing tasks
- Keep `PROJECT_OVERVIEW.md` current with major changes