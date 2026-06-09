# Oasis Equipment Rental Website

A modern, professional website for Oasis Equipment Rental serving the Central Coast of California.

## Features

- **Equipment Rental Catalog** - Browse construction tools, moving trucks, and equipment
- **Lumber & Materials** - Quality building materials with competitive pricing
- **Location Information** - Two convenient locations in Morro Bay and Los Osos
- **Customer Portal** - User registration and login for rental management
- **Admin Dashboard** - Complete management system for staff
- **Responsive Design** - Optimized for all devices
- **Contact Integration** - Direct phone calling and contact forms

## Tech Stack

- **Framework:** Next.js 14 with TypeScript
- **Styling:** Tailwind CSS with custom theme
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Deployment:** Vercel
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/FixxaCorp/oasis-equipment-rental.git
   cd oasis-equipment-rental
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

4. Set up the database:
   
   Create the following tables in your Supabase project:

   ```sql
   -- Customers table
   CREATE TABLE customers (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     created_at TIMESTAMPTZ DEFAULT NOW(),
     email TEXT UNIQUE NOT NULL,
     name TEXT NOT NULL,
     phone TEXT,
     company TEXT,
     address TEXT,
     city TEXT,
     state TEXT DEFAULT 'CA',
     zip TEXT,
     notes TEXT,
     is_contractor BOOLEAN DEFAULT FALSE
   );

   -- Equipment table
   CREATE TABLE equipment (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     created_at TIMESTAMPTZ DEFAULT NOW(),
     name TEXT NOT NULL,
     category TEXT NOT NULL,
     daily_rate DECIMAL(10,2) NOT NULL,
     weekly_rate DECIMAL(10,2) NOT NULL,
     description TEXT,
     available BOOLEAN DEFAULT TRUE,
     location TEXT CHECK (location IN ('morro_bay', 'los_osos')) NOT NULL,
     condition TEXT,
     serial_number TEXT
   );

   -- Rentals table
   CREATE TABLE rentals (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     created_at TIMESTAMPTZ DEFAULT NOW(),
     customer_id UUID REFERENCES customers(id) NOT NULL,
     equipment_id UUID REFERENCES equipment(id) NOT NULL,
     start_date DATE NOT NULL,
     end_date DATE NOT NULL,
     daily_rate DECIMAL(10,2) NOT NULL,
     total_cost DECIMAL(10,2) NOT NULL,
     status TEXT CHECK (status IN ('pending', 'active', 'completed', 'cancelled')) DEFAULT 'pending',
     notes TEXT,
     pickup_location TEXT CHECK (pickup_location IN ('morro_bay', 'los_osos')) NOT NULL,
     return_location TEXT CHECK (return_location IN ('morro_bay', 'los_osos')) NOT NULL,
     delivery_required BOOLEAN DEFAULT FALSE,
     delivery_address TEXT
   );

   -- Lumber orders table
   CREATE TABLE lumber_orders (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     created_at TIMESTAMPTZ DEFAULT NOW(),
     customer_id UUID REFERENCES customers(id) NOT NULL,
     items JSONB NOT NULL,
     total_cost DECIMAL(10,2) NOT NULL,
     status TEXT CHECK (status IN ('quote', 'ordered', 'ready', 'delivered', 'completed')) DEFAULT 'quote',
     delivery_required BOOLEAN DEFAULT FALSE,
     delivery_address TEXT,
     pickup_location TEXT CHECK (pickup_location IN ('morro_bay', 'los_osos')) NOT NULL,
     notes TEXT
   );
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Set these in your Vercel dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Project Structure

```
├── app/                    # Next.js 14 app directory
│   ├── about/             # About page
│   ├── admin/             # Admin dashboard
│   ├── equipment/         # Equipment catalog
│   ├── locations/         # Location information
│   ├── login/             # Authentication
│   ├── lumber/            # Lumber catalog
│   ├── team/              # Team page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # Reusable components
│   ├── Footer.tsx
│   └── Navbar.tsx
├── lib/                   # Utilities
│   └── supabase.ts       # Supabase client & types
├── public/               # Static assets
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind config
└── package.json
```

## Features Overview

### Public Pages
- **Homepage** - Hero section, services overview, locations, contact
- **Equipment** - Complete equipment catalog with categories and pricing
- **Lumber** - Building materials with detailed pricing tables
- **Locations** - Two location details with hours, contact, and service areas
- **About** - Company story, values, and mission
- **Team** - Staff profiles and specialties

### Authentication & User Portal
- **Login/Register** - Customer account creation and authentication
- **Dashboard** - Rental history and account management (TODO)

### Admin Panel
- **Dashboard** - Overview stats and recent activity
- **Customers** - Customer management and search
- **Equipment** - Equipment inventory management
- **Rentals** - Rental tracking and management

## Contact Information

### Morro Bay Location
- **Address:** 540 Morro Road, Morro Bay, CA 93442
- **Phone:** (805) 772-3335
- **Hours:** Mon-Fri 7AM-5PM, Sat 8AM-5PM, Sun Closed

### Los Osos Location
- **Address:** 2101 9th Street, Los Osos, CA 93402
- **Phone:** (805) 528-3335
- **Hours:** Mon-Fri 7AM-4:30PM, Sat 8AM-4:30PM, Sun Closed
- **Features:** 24-hour return available

## License

This project is proprietary software for Oasis Equipment Rental.

## Support

For technical support or questions about the website, contact the development team.
For business inquiries, call (805) 772-3335.