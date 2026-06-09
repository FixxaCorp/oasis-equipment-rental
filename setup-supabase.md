# Supabase Setup Instructions

## 1. Create Supabase Project

1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Choose organization: FixxaCorp (or your preferred org)
4. Project name: `oasis-equipment-rental`
5. Database password: Generate a strong password
6. Region: Choose closest to your users (US West recommended)

## 2. Get API Keys

After project creation, go to Project Settings > API:
- Copy the `Project URL` 
- Copy the `anon public` key
- Copy the `service_role` key (keep this secret!)

## 3. Update Environment Variables

Update `.env.local` with your actual values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 4. Run Database Migration

In the Supabase dashboard, go to SQL Editor and run the migration:

Copy and paste the content from `supabase/migrations/20241208000001_initial_schema.sql`

This will:
- Create all necessary tables (customers, equipment, rentals, lumber_orders)
- Set up Row Level Security policies  
- Insert sample data for testing

## 5. Configure Authentication

Go to Authentication > Settings:
- Enable email confirmations if desired
- Set site URL to your domain
- Configure email templates

## 6. Test the Setup

Run the development server:
```bash
npm run dev
```

Visit http://localhost:3000 and test:
- Equipment catalog should load
- User registration should work
- Admin panel should show sample data

## 7. Deploy to Vercel

1. Push code to GitHub (already done)
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`  
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Deploy!

## 8. Production Domain Setup

After deployment:
1. Add your production domain to Supabase Auth settings
2. Update site URL in Supabase dashboard
3. Test all functionality on production

Your website will be live and fully functional!