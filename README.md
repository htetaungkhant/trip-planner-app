# Travel Planner 🌍

A mobile travel planning app built with React Native and Expo, designed to help users plan trips, discover attractions, and save favorite places.

## Design

📐 **Figma**: [Travel Plan - Htet Aung Khant](https://www.figma.com/design/IjWmKjeGrU1pHv0RkXFmVT/Travel-Plan--Htet-Aung-Khant-?m=auto&t=PSHGHi3i2KDyWWQh-6)

_Features splash, login, home, trip planning, and saved screens._

---

## Tech Stack

| Category             | Technology                      | Description                       |
| -------------------- | ------------------------------- | --------------------------------- |
| **Framework**        | React Native 0.81 + Expo SDK 54 | Cross-platform mobile development |
| **Navigation**       | Expo Router 6                   | File-based stack navigation       |
| **State Management** | Zustand                         | Lightweight global state          |
| **Server State**     | TanStack Query                  | Data fetching & caching           |
| **Styling**          | NativeWind (Tailwind CSS 3.3)   | Utility-first styling             |
| **Auth Storage**     | Expo SecureStore                | Secure token persistence          |
| **Language**         | TypeScript 5.9                  | Type safety                       |

---

## Project Structure

```
trip-planner/
├── app/                          # Expo Router screens
│   ├── (auth)/                   # Authentication flow
│   │   ├── _layout.tsx           # Auth stack layout
│   │   ├── index.tsx             # Splash screen
│   │   └── login.tsx             # Google OAuth login
│   ├── (home)/                   # Main app
│   │   ├── _layout.tsx           # Home stack layout
│   │   └── index.tsx             # Home with search & attractions
│   ├── plan/                     # Trip planning flow
│   │   ├── _layout.tsx           # Plan stack layout
│   │   ├── index.tsx             # Start planning
│   │   └── [id].tsx              # Trip details (dynamic route)
│   ├── saved.tsx                 # Saved plans & places
│   ├── _layout.tsx               # Root layout with providers
│   └── +not-found.tsx            # 404 page
│
├── src/
│   ├── components/
│   │   └── ui/                   # Reusable UI components
│   │       ├── Button.tsx        # Primary/secondary/outline variants
│   │       ├── Card.tsx          # Card & PlaceCard components
│   │       ├── Input.tsx         # Input & SearchInput
│   │       └── Modal.tsx         # Modal dialog
│   ├── stores/                   # Zustand stores
│   │   ├── authStore.ts          # Auth state + SecureStore persistence
│   │   └── planStore.ts          # Trip plans & saved places
│   ├── hooks/                    # Custom React hooks
│   │   ├── useAuth.ts            # Auth convenience hook
│   │   └── useTheme.ts           # Theme/dark mode hook
│   ├── services/                 # API layer
│   │   └── api.ts                # HTTP client + typed endpoints
│   ├── constants/                # Design tokens
│   │   ├── colors.ts             # Color palette from Figma
│   │   └── fonts.ts              # Typography settings
│   └── types/                    # TypeScript definitions
│       └── index.ts
│
├── constants/
│   └── Colors.ts                 # Theme colors for components
├── tailwind.config.js            # NativeWind configuration
├── global.css                    # Tailwind directives
└── app.json                      # Expo configuration
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd trip-planner

# Install dependencies
npm install

# Start development server
npm start
```

### Running the App

After `npm start`, press:

- `i` — Open in iOS Simulator
- `a` — Open in Android Emulator
- `w` — Open in web browser

Or scan the QR code with [Expo Go](https://expo.dev/go) on your device.

---

## Navigation Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Splash    │ ──▶ │    Login    │ ──▶ │    Home     │
│  (auth/)    │     │ (auth/login)│     │  (home/)    │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                    ┌──────────────────────────┼──────────────────┐
                    ▼                          ▼                  ▼
            ┌─────────────┐           ┌─────────────┐     ┌─────────────┐
            │    Saved    │           │ Start Plan  │     │  Attractions│
            │  (saved)    │           │  (plan/)    │     │   (cards)   │
            └─────────────┘           └──────┬──────┘     └─────────────┘
                                             ▼
                                     ┌─────────────┐
                                     │ Trip Detail │
                                     │ (plan/[id]) │
                                     └─────────────┘
```

---

## State Management

### Auth Store (`src/stores/authStore.ts`)

- User authentication state
- Token persistence with Expo SecureStore
- Login/logout actions

### Plan Store (`src/stores/planStore.ts`)

- Current trip planning state
- Saved plans and places
- Favorite toggling

---

## Design System

Colors are derived from Figma designs:

| Token            | Value     | Usage            |
| ---------------- | --------- | ---------------- |
| `primary`        | `#3B82F6` | Buttons, headers |
| `primary-dark`   | `#2563EB` | Pressed states   |
| `background`     | `#FFFFFF` | Page backgrounds |
| `surface`        | `#F8FAFC` | Cards, inputs    |
| `text`           | `#1E293B` | Primary text     |
| `text-secondary` | `#64748B` | Secondary text   |
| `border`         | `#E2E8F0` | Dividers         |

---

## Scripts

```bash
npm start        # Start Expo development server
npm run ios      # Run on iOS simulator
npm run android  # Run on Android emulator
npm run web      # Run in web browser
npm run lint     # Run ESLint
npm run test     # Run tests
```

---

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` and `npx tsc --noEmit`
4. Submit a pull request

---

## License

MIT
