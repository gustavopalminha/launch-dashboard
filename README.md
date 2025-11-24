# SpaceX Launch Dashboard

A modern Mission Control Dashboard for exploring SpaceX launches, built with Next.js, TypeScript, and Tailwind CSS.

![SpaceX Launch Dashboard Preview](docs/home_preview.png)

## Features

✅ **Launch List** - Browse all SpaceX launches with pagination

✅ **Search & Filter** - Search by name and filter by status (success/failure/upcoming)

✅ **Launch Details** - Expandable cards with mission details, rocket info, and media links

✅ **Favorites** - Save favorite launches with localStorage persistence

✅ **Dark Mode** - Toggle between light and dark themes

✅ **Animations** - Smooth transitions and micro-interactions

✅ **Responsive Design** - Works on all screen sizes

✅ **E2E Tests** - Comprehensive Playwright test coverage

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **API**: SpaceX API v5
- **Testing**: Playwright for E2E tests
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js >= 20
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Testing

```bash
# Install Playwright browsers (required for E2E tests)
npx playwright install chromium firefox webkit

# Run unit tests
npm test

# Run E2E tests
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui
```

**Note**: E2E tests require Chromium, Firefox, and WebKit browsers to be installed. Run the install command above before running tests for the first time.

## Project Structure

```
├── app/                           # Next.js app directory
│   ├── favorites/                 # Favorites page
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── components/                    # React components (Atomic Design)
│   ├── atoms/                     # Basic building blocks
│   │   ├── DetailRow.tsx
│   │   ├── ExternalLink.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── LoadMoreButton.tsx
│   │   └── StatusBadge.tsx
│   ├── molecules/                 # Simple component combinations
│   │   ├── SearchBar.tsx
│   │   ├── StatusFilter.tsx
│   │   └── ThemeToggle.tsx
│   ├── organisms/                 # Complex component sections
│   │   ├── ErrorState.tsx
│   │   ├── LaunchCard.tsx
│   │   ├── LaunchDetails.tsx
│   │   ├── LaunchGrid.tsx
│   │   ├── LoadingState.tsx
│   │   ├── Navigation.tsx
│   │   ├── NoResultsFavorites.tsx
│   │   ├── NoResultsSearch.tsx
│   │   ├── PageHeader.tsx
│   │   └── SearchSection.tsx
│   ├── templates/                  # Page-level layouts
│   │   ├── AppLayout.tsx
│   │   └── PageLayout.tsx
│   └── ui/                         # shadcn/ui components
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── select.tsx
│       └── skeleton.tsx
├── contexts/                       # React contexts
│   └── PageContext.tsx             # Page state management
├── hooks/                          # Custom React hooks
│   ├── use-favorites.ts            # Favorites management
│   ├── use-theme.ts                # Theme management
│   ├── useDebounce.ts              # Debounce hook
│   ├── useLaunches.ts              # Launch data fetching
│   └── useLocalStorage.ts          # LocalStorage hook
├── lib/                            # Utilities
│   ├── api.ts                      # API client
│   ├── constants.ts                # App constants
│   ├── launch-utils.ts             # Launch helper functions
│   ├── types.ts                    # TypeScript types
│   └── utils.ts                    # General utilities
├── e2e/                            # E2E tests
│   ├── accessibility.spec.ts
│   ├── combined-filters.spec.ts
│   ├── dark-mode.spec.ts
│   ├── error-handling.spec.ts
│   ├── favorites.spec.ts
│   ├── filters.spec.ts
│   ├── launch-details.spec.ts
│   ├── launch-list.spec.ts
│   ├── launches.spec.ts
│   ├── navigation.spec.ts
│   ├── pagination.spec.ts
│   └── search.spec.ts
└── docs/                           # Documentation
    ├── atomic-design-structure.md
```

## Features in Detail

### Launch List
- Displays 30 launches per page
- "Load More" button for pagination
- Staggered fade-in animations

### Search & Filter
- Full-text search by mission name
- Filter by status: All, Success, Failure, Upcoming
- Real-time results

### Launch Details
- Expandable cards with smooth animations
- Flight number, rocket name, region
- Rocket images with zoom on hover
- Mission details
- Links to articles, YouTube, Wikipedia

### Favorites
- Click heart icon to save/remove favorites
- Persists in localStorage
- Dedicated favorites page
- Animated heart icon on toggle

### Dark Mode
- System preference detection
- Manual toggle with sun/moon icon
- Smooth theme transitions
- No flash of unstyled content (FOUC)

### Animations
- Card hover effects (lift and shadow)
- Staggered card entry animations
- Smooth expand/collapse transitions
- Heart icon scale animation
- Image zoom on hover
- Link gap animation on hover
- Theme toggle rotation

## API Integration

Uses SpaceX API v5 with the `/launches/query` endpoint:

```typescript
POST https://api.spacexdata.com/v5/launches/query
```

Supports:
- Text search
- Status filtering
- Pagination
- Population of related data (rocket, launchpad)

## License

MIT
