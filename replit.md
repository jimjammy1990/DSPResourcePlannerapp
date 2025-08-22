# DSP Resource Planner

## Overview

DSP Resource Planner is a web application designed for managing deicing service provider (DSP) operations at airports. The application provides comprehensive tools for flight scheduling, resource planning, and operational reporting with real-time dashboard analytics. Built as a mobile-first application with bottom tab navigation, it helps airport ground services optimize truck allocation, staff scheduling, and capacity planning for aircraft deicing operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Library**: Radix UI components with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Routing**: Wouter for lightweight client-side routing with three main sections (Dashboard, Planning, Reports)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Runtime**: Node.js with Express.js server providing RESTful API endpoints
- **Language**: TypeScript with ES modules for type safety and modern JavaScript features
- **Development Server**: Custom Vite integration for hot module replacement in development
- **API Design**: RESTful endpoints organized around core entities (flights, aircraft configs, staff schedules, parameters)
- **Error Handling**: Centralized error middleware with structured JSON responses

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database interactions
- **Schema Management**: Drizzle migrations with shared schema definitions between client and server
- **Database Provider**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL
- **Fallback Storage**: In-memory storage implementation for development and testing scenarios
- **Data Models**: Five core entities - users, flights, aircraft configs, staff schedules, and operational parameters

### Mobile-First Design Patterns
- **Navigation**: Bottom tab navigation optimized for mobile interaction patterns
- **Layout**: Responsive design with mobile-first breakpoints and touch-friendly interface elements
- **Components**: Card-based layout with proper spacing and typography for mobile readability
- **Interactions**: Touch-optimized buttons, form controls, and interactive elements

### Application Modules
- **Dashboard**: Real-time KPI monitoring, flight filtering, parameter controls, and hourly aircraft tracking
- **Planning**: Aircraft configuration management, staff scheduling, and resource allocation heatmaps
- **Reports**: Interactive flight strip analysis, timeline controls, and data export functionality (XLSX, CSV formats)

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database toolkit with migration support

### UI and Component Libraries
- **Radix UI**: Headless component primitives for accessibility and customization
- **Lucide React**: Icon library for consistent iconography
- **TanStack Query**: Server state management and caching solution
- **Embla Carousel**: Carousel/slider components for data visualization

### Development and Build Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins for debugging and error overlay

### Form and Validation
- **React Hook Form**: Performance-focused form library
- **Zod**: TypeScript-first schema validation
- **Hookform Resolvers**: Integration layer between React Hook Form and Zod

### Styling and Theming
- **Tailwind CSS**: Utility-first CSS framework
- **Class Variance Authority**: Type-safe variant API for component styling
- **PostCSS**: CSS processing and optimization