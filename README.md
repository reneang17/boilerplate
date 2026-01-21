# Next.js Boilerplate

A professional Next.js boilerplate/starter project demonstrating modern patterns and best practices.

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- React Query (server state management)
- Zustand (client state management)
- React Hook Form + Zod (forms/validation)
- Jest + React Testing Library (testing)

## Project Status

🚧 This is a work in progress. Full documentation will be added as the project develops.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Run ESLint with auto-fix
npm run format       # Format all files with Prettier
npm run format:check # Check formatting without changing files
```

## What's Included

### ✅ Commit 1: Initial Project Setup

- Next.js 16.1.4 with App Router
- TypeScript configuration (strict mode)
- Tailwind CSS v4
- Organized folder structure:
  - `src/app` - App Router pages and layouts
  - `src/components/ui` - Reusable UI components
  - `src/components/features` - Feature-specific components
  - `src/hooks` - Custom React hooks
  - `src/lib` - Utility functions
  - `src/services` - API service layer
  - `src/stores` - Zustand stores (client state)
  - `src/types` - TypeScript type definitions
- Path aliases configured (`@/*` → `./src/*`)

### ✅ Commit 2: Code Quality Tooling

#### ESLint Configuration

- Configured with Next.js recommended rules
- TypeScript-specific linting rules
- Integrated with Prettier to avoid conflicts

#### Prettier Configuration

- Consistent code formatting across the project
- Configured with sensible defaults (semi-colons, single quotes, etc.)
- `.prettierignore` excludes build artifacts and dependencies

#### Husky Pre-commit Hooks

- Automatically runs lint-staged before each commit
- Ensures code quality and formatting consistency
- Prevents committing code with linting errors

#### lint-staged

- Automatically lints and formats staged files
- Only processes changed files (faster commits)
- Runs ESLint with `--fix` and Prettier on JS/TS files
- Formats JSON, CSS, and Markdown files

**Key Benefits:**

- Automated code quality checks
- Consistent code style across the team
- No more "format on save" debates - it's enforced
- Catches errors before they reach the repository

### ✅ Commit 3: Core UI Components

#### Button Component (`src/components/ui/Button.tsx`)

- **Variants:** `primary`, `secondary`, `outline`
- **Sizes:** `sm`, `md`, `lg`
- **Features:**
  - Loading state with spinner animation
  - Disabled state
  - Full TypeScript support
  - Accessible (focus states, ARIA attributes)
  - Dark mode support

**Usage:**

```tsx
<Button variant="primary" size="lg" isLoading={isLoading}>
  Submit
</Button>
```

#### Input Component (`src/components/ui/Input.tsx`)

- **Features:**
  - Optional label with required indicator
  - Helper text support
  - Error state with error message
  - Full accessibility (ARIA attributes, labels, error announcements)
  - Uses React's `useId` for unique IDs
  - Dark mode support

**Usage:**

```tsx
<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  helperText="We'll never share your email"
  error={errors.email}
  required
/>
```

#### Card Component (`src/components/ui/Card.tsx`)

- **Composable Architecture:**
  - `Card` - Main wrapper
  - `CardHeader` - Header section with border
  - `CardBody` - Main content area
  - `CardFooter` - Footer section with border
- Flexible: Use parts independently or together
- Dark mode support
- Full TypeScript support

**Usage:**

```tsx
<Card>
  <CardHeader>
    <h2>Card Title</h2>
  </CardHeader>
  <CardBody>
    <p>Card content goes here</p>
  </CardBody>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

#### Utility Function (`src/lib/utils.ts`)

- `cn()` function for merging Tailwind CSS classes
- Uses `clsx` for conditional classes
- Uses `tailwind-merge` to resolve class conflicts

**Usage:**

```tsx
className={cn(
  "base-classes",
  condition && "conditional-class",
  "override-class"  // This will override conflicting classes
)}
```

#### Components Demo Page

- Visit `/components-demo` to see all components in action
- Interactive examples with state management
- Demonstrates all variants, sizes, and states

## Folder Structure

```
src/
├── app/                    # Next.js App Router
│   ├── components-demo/    # UI components showcase
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── index.ts       # Component exports
│   └── features/          # Feature-specific components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
│   └── utils.ts           # Class name utility
├── services/              # API service layer
├── stores/                # Zustand stores (client state)
└── types/                 # TypeScript type definitions
```

## Architecture Decisions

### Why Two State Management Tools?

This boilerplate uses **two different state management tools** for different purposes:

1. **React Query** → For **server state** (data from APIs)
   - Fetching, caching, and revalidating API data
   - Loading/error/success states for async operations
   - Examples: user data, posts list, search results

2. **Zustand** → For **client state** (data that lives only in the browser)
   - UI state that persists across pages
   - User preferences
   - Examples: theme (dark/light), sidebar open/closed, toast notifications

This separation follows the principle: **"Use the right tool for the right job."**

## Development Guidelines

### Component Patterns

- Use `forwardRef` for components that need DOM refs
- Use TypeScript interfaces for all props
- Follow accessibility best practices (ARIA attributes, semantic HTML)
- Support dark mode with Tailwind's `dark:` prefix

### Code Quality

- All code is automatically linted and formatted on commit
- Follow TypeScript strict mode rules
- Use path aliases (`@/components` instead of relative paths)

## Next Steps

- [ ] Modal and Toast components with Zustand
- [ ] Theme system with Zustand and localStorage
- [ ] Dashboard layout with sidebar
- [ ] React Query setup and data fetching
- [ ] Authentication flow
- [ ] Form handling with React Hook Form + Zod
- [ ] Testing setup with Jest and React Testing Library

## License

MIT
