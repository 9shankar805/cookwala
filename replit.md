# Overview

This is a full-stack web application for a food service platform called COOX, which connects users with professional cooks, chefs, bartenders, waiters, and kitchen cleaners for home services. The platform allows users to browse services, view menus with various cuisines and dishes, explore professionals, book services for different occasions, and make payments through Stripe integration.

The application features a modern, responsive design with mobile-first navigation, authentication through Replit's OIDC system, and a comprehensive booking flow that includes service selection, menu customization, professional assignment, and payment processing.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with conditional routes based on authentication status
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Passport.js with OpenID Connect strategy for Replit authentication
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful API endpoints with consistent error handling and logging middleware

## Database Design
- **Database**: PostgreSQL with Drizzle schema definitions
- **Key Entities**: Users, Services, Professionals, Cuisines, Dishes, Occasions, Bookings, Cities
- **Relationships**: Well-defined foreign key relationships between entities
- **Session Storage**: Dedicated sessions table for user session persistence

## Authentication & Authorization
- **Provider**: Replit OIDC authentication with automatic user provisioning
- **Session Management**: Secure session handling with HTTP-only cookies
- **Route Protection**: Middleware-based route protection for authenticated endpoints
- **User Management**: Automatic user creation and profile management

## Payment Integration
- **Provider**: Stripe for payment processing
- **Implementation**: React Stripe.js for frontend payment forms
- **Security**: Server-side payment intent creation and validation
- **Booking Integration**: Payment status tracking within booking records

## File Structure & Organization
- **Monorepo Structure**: Shared schema and types between client and server
- **Component Organization**: Feature-based component structure with reusable UI components
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Environment Configuration**: Separate development and production configurations

## Mobile-First Design
- **Responsive Layout**: Mobile-bottom navigation with desktop header navigation
- **Touch Interactions**: Optimized for mobile touch interfaces
- **Progressive Enhancement**: Desktop features layer on top of mobile base experience

# External Dependencies

## Core Services
- **Neon Database**: PostgreSQL database hosting with connection pooling
- **Replit Authentication**: OIDC-based user authentication and authorization
- **Stripe**: Payment processing and subscription management

## Frontend Libraries
- **React Ecosystem**: React 18 with TypeScript, Wouter for routing
- **UI Framework**: Radix UI primitives with shadcn/ui components
- **Styling**: Tailwind CSS with PostCSS processing
- **State Management**: TanStack React Query for server state
- **Form Management**: React Hook Form with Hookform Resolvers for Zod integration

## Backend Dependencies
- **Database**: Drizzle ORM with PostgreSQL driver (@neondatabase/serverless)
- **Authentication**: Passport.js with OpenID Connect strategy
- **Session Management**: Express-session with connect-pg-simple
- **Payment Processing**: Stripe Node.js SDK
- **Development Tools**: TSX for TypeScript execution, ESBuild for production builds

## Build & Development Tools
- **Build System**: Vite for frontend bundling with React plugin
- **TypeScript**: Strict type checking across the entire codebase
- **Development**: Hot module replacement and runtime error overlays
- **Production**: Optimized builds with proper asset handling

## External APIs & Integrations
- **Stripe API**: Payment intent creation, customer management, subscription handling
- **Replit OIDC**: User authentication and profile information
- **Image CDN**: External image hosting for service and professional photos