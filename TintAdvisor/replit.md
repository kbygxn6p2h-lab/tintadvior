# TintFinder - Car Window Tint Recommendation App

## Overview

TintFinder is a web application that helps users find the perfect window tint percentage for their car. The app provides personalized tint recommendations based on user preferences (privacy, heat reduction, UV protection, glare reduction), validates recommendations against state-specific legal limits, and offers visual previews of different tint levels. Built as a full-stack TypeScript application, it features an interactive questionnaire interface with visual comparisons and real-time recommendation generation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing. The application is primarily a single-page app with a home page and questionnaire flow.

**UI Component System**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The design follows the "New York" style variant with custom automotive-focused theming.

**State Management**: 
- React Query (@tanstack/react-query) for server state management and API requests
- Local React state (useState) for UI interactions and form data
- Theme state managed via Context API (ThemeProvider)

**Form Handling**: React Hook Form with Zod for schema validation, ensuring type-safe form inputs that match the shared schema definitions.

**Styling Approach**: Tailwind CSS with a custom design system featuring CSS variables for theming, Material Design-inspired components with automotive customization, and responsive layouts optimized for mobile-first design.

**Key Design Decisions**:
- Progressive disclosure pattern in the questionnaire (4-step flow)
- Visual tint previews using SVG rendering for consistency across devices
- Responsive grid layouts adapting from single-column (mobile) to multi-column (desktop)
- Dark/light theme support with localStorage persistence

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API with a single primary endpoint (`POST /api/recommend`) that accepts questionnaire responses and returns tint recommendations.

**Request Processing**:
- JSON body parsing with raw body preservation for potential webhook integrations
- Zod schema validation for all incoming requests
- Custom logging middleware for API request/response tracking

**Recommendation Engine**: Server-side calculation logic (`server/lib/tintRecommendation.ts`) that:
- Processes user preferences with weighted scoring
- Validates against state-specific tint laws
- Returns legal status (legal/warning/illegal) with reasoning breakdown

**Development Setup**: Vite middleware integration for HMR (Hot Module Replacement) in development, with separate production build process.

**Build Strategy**: 
- Frontend: Vite builds React app to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js` as ESM module
- Monorepo structure with shared schema definitions

### Data Storage Solutions

**Current Implementation**: In-memory storage stub (`server/storage.ts`) with interface definition for future persistence layer.

**Database Configuration**: Drizzle ORM configured for PostgreSQL with:
- Connection via Neon serverless adapter (@neondatabase/serverless)
- Schema defined in `shared/schema.ts` for type-safe database operations
- Migration strategy using drizzle-kit

**Data Models**: 
- `QuestionnaireResponse`: User input with state, preferences (1-10 scales), and window type
- `TintRecommendation`: Calculated output with percentage, VLT, reasoning scores, legal status

**Design Decision**: Database provisioning is optional; the app currently functions stateless for recommendations. Future enhancements could add user accounts, saved preferences, or recommendation history.

### External Dependencies

**UI Component Library**: Radix UI provides accessible, unstyled primitives for dialogs, dropdowns, sliders, accordions, and other interactive components. Choice rationale: accessibility-first, headless architecture allows full styling control.

**Styling Dependencies**:
- Tailwind CSS for utility-first styling
- class-variance-authority for type-safe component variants
- clsx/tailwind-merge for conditional class merging

**Form & Validation**:
- React Hook Form for performant form state management
- Zod for runtime type validation and TypeScript inference
- @hookform/resolvers for Zod integration

**State Management**: TanStack Query (React Query) for server state caching, background refetching, and optimistic updates.

**Development Tools**:
- Replit-specific plugins for runtime error overlay, cartographer, and dev banner
- TypeScript for type safety across the stack
- ESBuild for fast server bundling

**Third-Party Data**: State tint law database embedded in code (`STATE_TINT_LAWS` in both frontend and backend). No external API calls for legal data; this is a static reference that may need periodic updates to reflect law changes.

**Asset Management**: Google Fonts CDN for typography (Inter, DM Sans, Geist Mono, Architects Daughter, Fira Code). Generated images stored in `attached_assets/generated_images/`.