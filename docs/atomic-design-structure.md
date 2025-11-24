# Atomic Design Structure - Visual Guide

## Component Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                         PAGES                                │
│  (app/page.tsx, app/favorites/page.tsx)                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      TEMPLATES                               │
│  • PageLayout - Consistent page structure                   │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      ORGANISMS                               │
│  • Navigation - Top navigation bar                          │
│  • PageHeader - Page title and counter                      │
│  • SearchSection - Search and filter area                   │
│  • LaunchGrid - Grid of launch cards                        │
│  • LaunchCard - Individual launch card                      │
│  • LaunchDetails - Expandable launch details                │
│  • LoadingState - Loading skeleton grid                     │
│  • ErrorState - Error message display                       │
│  • NoResults - Empty state message                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      MOLECULES                               │
│  • SearchBar - Search input with debounce                   │
│  • StatusFilter - Status dropdown selector                  │
│  • ThemeToggle - Light/dark mode toggle                     │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                        ATOMS                                 │
│  • StatusBadge - Colored status indicator                   │
│  • DetailRow - Label-value pair display                     │
│  • ExternalLink - Link with icon                            │
│  • LoadingSpinner - Spinner animation                       │
│  • LoadMoreButton - Pagination button                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    UI COMPONENTS                             │
│  (shadcn/ui - unchanged)                                    │
│  • Button, Card, Input, Select, Skeleton, Badge             │
└─────────────────────────────────────────────────────────────┘
```

## Component Dependencies

### LaunchCard (Organism)
```
LaunchCard
├── StatusBadge (Atom)
├── LaunchDetails (Organism)
│   ├── DetailRow (Atom) × 4
│   ├── ExternalLink (Atom) × 3
│   ├── LoadingSpinner (Atom)
│   └── Image (Next.js)
├── Button (UI)
└── Card (UI)
```

### LaunchGrid (Organism)
```
LaunchGrid
├── LaunchCard (Organism) × N
└── LoadMoreButton (Atom)
```

### SearchSection (Organism)
```
SearchSection
├── SearchBar (Molecule)
│   └── Input (UI)
└── StatusFilter (Molecule)
    └── Select (UI)
```

### PageLayout (Template)
```
PageLayout
├── PageHeader (Organism)
├── SearchSection (Organism) [optional]
└── Children (Content)
    ├── LaunchGrid (Organism)
    │   ├── LaunchCard (Organism) × N
    │   └── LoadMoreButton (Atom)
    ├── LoadingState (Organism)
    │   └── Skeleton (UI) × N
    ├── ErrorState (Organism)
    ├── NoResultsSearch (Organism)
    └── NoResultsFavorites (Organism)
```

### AppLayout (Template)
```
AppLayout
├── Navigation (Organism)
│   ├── ThemeToggle (Molecule)
│   └── Link (Next.js) × 2
└── Children (Page Content)
```

## Custom Hooks Usage

### useLaunches
- **Used by**: app/page.tsx
- **Dependencies**: queryLaunches (API), buildLaunchQuery (Utils)
- **Purpose**: Centralized launch data fetching with pagination

### useFavorites
- **Used by**: app/page.tsx, app/favorites/page.tsx
- **Dependencies**: useLocalStorage
- **Purpose**: Manage favorite launches

### useTheme
- **Used by**: ThemeToggle (Molecule)
- **Dependencies**: useLocalStorage
- **Purpose**: Manage light/dark theme

### useDebounce
- **Used by**: SearchBar (Molecule)
- **Purpose**: Debounce search input

### useLocalStorage
- **Used by**: useFavorites, useTheme
- **Purpose**: Generic localStorage management

## Utility Functions

### lib/launch-utils.ts
```typescript
getStatus(launch) → 'success' | 'failure' | 'upcoming'
buildLaunchQuery(searchQuery, statusFilter) → Query Object
```

### lib/constants.ts
```typescript
STATUS_CONFIG - Status badge configuration
FAVORITES_KEY - LocalStorage key for favorites
THEME_KEY - LocalStorage key for theme
DEBOUNCE_DELAY - Search debounce delay (700ms)
ITEMS_PER_PAGE - Pagination limit (30)
```

## Data Flow

```
User Input
    ↓
SearchBar/StatusFilter (Molecules)
    ↓
Page State (searchQuery, statusFilter)
    ↓
useLaunches Hook
    ↓
buildLaunchQuery (Utils)
    ↓
queryLaunches (API)
    ↓
SpaceX API
    ↓
Launch Data
    ↓
LaunchGrid (Organism)
    ↓
LaunchCard (Organism)
    ↓
User Display
```

## Benefits of This Structure

### 1. **Single Responsibility**
Each component has one clear purpose and responsibility.

### 2. **Reusability**
- Atoms can be used in any molecule or organism
- Molecules can be used in any organism
- Organisms can be used in any template

### 3. **Testability**
- Small components are easier to test
- Clear dependencies make mocking straightforward
- Utilities can be tested independently

### 4. **Scalability**
- Easy to add new features following the same pattern
- Clear where new components should live
- Consistent architecture across the app

### 5. **Maintainability**
- Easy to locate components
- Changes to atoms automatically propagate
- Reduced code duplication
