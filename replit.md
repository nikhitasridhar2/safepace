# SafePace - Student Helper Matching Platform

## Overview

SafePace is a university-focused web application that connects students seeking help with peer helpers. The platform facilitates matching between students facing challenges (academic, mental health, time management, etc.) and fellow students who can provide support in those areas. The application features a mobile-first design with a fixed width (393px) optimized for iPhone screens.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens for consistent theming

**Design Decisions:**
- **Mobile-First Approach**: Fixed width layout (393x852px) designed specifically for iPhone dimensions, ensuring consistent experience across mobile devices
- **Component Library**: Uses Shadcn/ui's component approach where components are copied into the project rather than installed as dependencies, allowing full customization
- **Type Safety**: Full TypeScript implementation across client, server, and shared code for compile-time error detection
- **Modular Routing**: Page-based routing structure with dedicated components for each user flow (login, signup, profile creation, home)

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Build Process**: ESBuild for fast server-side bundling

**Design Decisions:**
- **API-First Design**: All application routes prefixed with `/api` for clear separation between API and static content
- **Storage Abstraction**: Interface-based storage layer (`IStorage`) allowing for database implementation swapping without changing business logic
- **Development/Production Separation**: Vite middleware integration in development for HMR, static serving in production
- **Request Logging**: Custom middleware for API request/response logging with duration tracking and response capture

### Data Storage

**Database:**
- **Type**: PostgreSQL (via Neon serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Schema Location**: Shared between client and server (`shared/schema.ts`)

**Data Models:**
1. **Users Table**:
   - Authentication credentials (username, password)
   - User type differentiation (student vs helper)
   - University affiliation

2. **Student Profiles Table**:
   - Personal information (name, major, year)
   - Help needs (subjects, challenges faced)
   - Availability schedule (JSONB for flexible day/time structure)
   - Bio/description

3. **Helper Profiles Table**:
   - Personal information (name, major, year)
   - Skills and expertise areas
   - Availability schedule (JSONB for flexible day/time structure)
   - Bio/description

**Schema Design Rationale:**
- Separate profile tables for students and helpers allow for different data requirements while maintaining a common user authentication base
- JSONB for availability provides flexibility for complex scheduling without rigid schema constraints
- Array types for subjects enable multi-select capabilities without junction tables

### Authentication & Authorization

**Current State**: 
- Basic user type differentiation (student vs helper) stored in user record
- Session-based authentication infrastructure prepared (connect-pg-simple dependency installed)
- No active authentication implementation visible in codebase yet

**Planned Approach**:
- Session-based authentication using PostgreSQL session store
- User type-based access control for different features
- University-specific data isolation

### External Dependencies

**Third-Party Services:**
- **Neon Database**: Serverless PostgreSQL hosting with HTTP-based connections (`@neondatabase/serverless`)
- **Google Fonts**: Custom font loading (Architects Daughter, DM Sans, Fira Code, Geist Mono)

**UI Component Libraries:**
- **Radix UI**: Comprehensive set of unstyled, accessible UI primitives (accordion, dialog, dropdown, select, etc.)
- **Embla Carousel**: Carousel/slider functionality
- **React Day Picker**: Date selection components
- **CMDK**: Command menu/palette component
- **Lucide React**: Icon library

**Utility Libraries:**
- **Class Variance Authority (CVA)**: Type-safe component variant management
- **clsx & tailwind-merge**: Conditional className composition
- **date-fns**: Date manipulation and formatting
- **Zod**: Runtime type validation with Drizzle integration
- **React Hook Form**: Form state management with validation

**Development Tools:**
- **Replit-specific plugins**: Runtime error overlay, cartographer, dev banner for Replit environment integration
- **Drizzle Kit**: Database migration and schema management CLI
- **TSX**: TypeScript execution for development server
- **PostCSS & Autoprefixer**: CSS processing pipeline

**Key Architectural Principles:**
- Path aliases (`@/`, `@shared/`, `@assets/`) for clean imports across the monorepo structure
- Shared schema and types between client and server preventing type drift
- Strict TypeScript configuration with ESNext modules
- Environment-based configuration (DATABASE_URL required at runtime)