# EduLearn - Online Course Platform

## Overview

EduLearn is a modern online course platform built with React and Express, designed to connect students with mentors through high-quality educational content. The platform features course discovery, mentor profiles, user authentication, and a personalized dashboard for enrolled students. The application follows a reference-based design approach inspired by leading education platforms like Udemy and Coursera, prioritizing visual course presentation and trust-building through mentor visibility.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Tailwind CSS for utility-first styling
- shadcn/ui component library (New York style) with Radix UI primitives

**Component Structure:**
- Atomic design pattern with reusable UI components in `client/src/components/ui/`
- Feature-specific components for course cards, mentor cards, category filters, header, footer, and hero sections
- Page-level components for different routes (Home, CourseDetail, MentorProfile, Auth, Dashboard)
- Custom hooks for mobile detection and toast notifications

**State Management:**
- React Query for asynchronous data fetching and caching
- Local component state with React hooks
- Query client configured with specific behaviors for 401 responses and infinite stale time

**Styling Approach:**
- Custom design system with CSS variables for theming (light/dark mode support)
- Tailwind configuration with extended color palette using HSL color space
- Custom utility classes for elevation effects (hover-elevate, active-elevate-2)
- Responsive design with mobile-first breakpoints

### Backend Architecture

**Technology Stack:**
- Express.js as the web application framework
- TypeScript with ES modules for type safety
- Node.js runtime with development and production build processes

**Server Structure:**
- Centralized route registration in `server/routes.ts`
- Vite integration for development with HMR (Hot Module Replacement)
- Custom middleware for request logging and JSON response capture
- Static file serving for production builds

**Storage Layer:**
- Abstraction through `IStorage` interface allowing multiple implementations
- In-memory storage (`MemStorage`) as default implementation
- Prepared for database integration with schema-first approach

### Database Architecture

**ORM and Schema:**
- Drizzle ORM for type-safe database operations
- PostgreSQL as the target database (configured via Neon serverless driver)
- Schema definition in `shared/schema.ts` with Zod validation integration
- Migration support through Drizzle Kit

**Current Schema:**
- Users table with UUID primary keys, username (unique), and password fields
- Validation schemas using drizzle-zod for insert operations

**Design Considerations:**
- Shared schema accessible to both client and server for type consistency
- UUID generation using database-level `gen_random_uuid()`
- Prepared for extension with courses, mentors, enrollments, and other entities

### Authentication & Session Management

**Planned Approach:**
- Session-based authentication with PostgreSQL session store (connect-pg-simple)
- Credential-based authentication flow through API endpoints
- Protected routes requiring authentication
- Session cookies with HTTP-only flag for security

### API Architecture

**Design Pattern:**
- RESTful API with `/api` prefix for all application endpoints
- JSON request/response format
- Standardized error handling with appropriate HTTP status codes
- Request body validation using Zod schemas

**Client-Server Communication:**
- Centralized API request utility in `lib/queryClient.ts`
- Automatic credential inclusion for authenticated requests
- Error handling with custom behaviors for unauthorized responses
- Response caching and invalidation strategies through React Query

### Asset Management

**Static Assets:**
- Generated images stored in `attached_assets/generated_images/`
- Course thumbnails, mentor avatars, and hero images
- Vite alias configuration (`@assets`) for consistent asset imports
- Optimized image loading with proper alt text for accessibility

### Build & Deployment

**Development Workflow:**
- TypeScript compilation without emit (type checking only)
- Vite dev server with runtime error overlay
- Express server running concurrently in development mode
- Hot module replacement for frontend changes

**Production Build:**
- Vite builds frontend to `dist/public`
- esbuild bundles server code to `dist`
- Single Node.js process serves both static files and API
- Environment-specific configuration through NODE_ENV

**Code Quality:**
- Strict TypeScript compiler options
- Path aliases for clean imports (@, @shared, @assets)
- Incremental compilation for faster builds
- ESM module system throughout

### Design System

**Typography:**
- DM Sans and Fira Code from Google Fonts
- Hierarchical sizing from text-sm to text-6xl
- Font weight variations for visual hierarchy

**Layout System:**
- Maximum container width of 7xl (80rem)
- Consistent spacing using Tailwind units (4, 6, 8, 12, 16, 20)
- Responsive grid patterns for course and mentor cards
- Sticky header navigation

**Component Patterns:**
- Card-based layouts with hover effects
- Badge system for course levels and categories
- Avatar components with fallback text
- Progress indicators for course completion
- Toast notifications for user feedback