# Aegis

A secure messaging platform designed for private communication between friends. Aegis replicates the core utility of WhatsApp while operating within specific technical and financial constraints.

## Features

- **Privacy & Identity:** Username-based registration without mobile phone numbers
- **Security Architecture:** End-to-end encryption (E2EE) for all conversations
- **Administrative Oversight:** Technical backdoor access for system administration
- **Cost Efficiency:** Built and hosted using only free-tier resources

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Deployment:** Free-tier cloud services (TBD)

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up Supabase environment variables:
   - Copy `.env.local.example` to `.env.local` (or create `.env.local` if it doesn't exist)
   - Add your Supabase project URL and keys:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
     SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here (optional, for admin operations)
     ```
   - Get these values from your Supabase project settings: https://app.supabase.com/project/_/settings/api

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/              # Next.js App Router pages and layouts
├── components/       # Reusable React components
├── lib/             # Utility functions and helpers
│   └── supabase/    # Supabase client configurations
├── public/          # Static assets
└── types/           # TypeScript type definitions
```

## Roadmap

### Phase 1: Zero-Cost Foundation
- Username-based registration system
- Basic messaging infrastructure
- Free cloud platform deployment

### Phase 2: Security & Access Integration
- End-to-end encryption implementation
- Administrative backdoor access

### Phase 3: Friend Group Launch
- Rollout to intended user group
- Resource usage monitoring

## License

Private project

