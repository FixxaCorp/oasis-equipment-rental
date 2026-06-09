# Deployment Guide for Oasis Equipment Rental

## Quick Deploy to Production

### 1. Deploy to Vercel (Recommended)

```bash
# Already pushed to GitHub
# Connect https://github.com/FixxaCorp/oasis-equipment-rental to Vercel

# Add these environment variables in Vercel dashboard:
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Vercel will auto-deploy on every push to main branch.

### 2. Alternative: Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy to Netlify
npm install -g netlify-cli
netlify deploy --prod --dir=.next
```

### 3. Manual Server Deployment

```bash
# On your server
git clone https://github.com/FixxaCorp/oasis-equipment-rental.git
cd oasis-equipment-rental
npm install
npm run build

# Set environment variables
export NEXT_PUBLIC_SUPABASE_URL="your_url"
export NEXT_PUBLIC_SUPABASE_ANON_KEY="your_key"
export SUPABASE_SERVICE_ROLE_KEY="your_service_key"

# Start production server
npm run start
```

## Custom Domain Setup

### For oasisequipmentrental.com:

1. **DNS Configuration:**
   ```
   A Record: @ → [Vercel IP]
   CNAME: www → [your-app].vercel.app
   ```

2. **Vercel Domain Setup:**
   - Go to Vercel dashboard → Domains
   - Add domain: `oasisequipmentrental.com`
   - Add domain: `www.oasisequipmentrental.com`

3. **SSL Certificate:**
   - Vercel automatically provisions SSL
   - Verify HTTPS is working

### Update Supabase Settings:

1. Go to Supabase dashboard → Authentication → Settings
2. Update Site URL: `https://oasisequipmentrental.com`
3. Add redirect URLs:
   - `https://oasisequipmentrental.com/**`
   - `https://www.oasisequipmentrental.com/**`

## Production Checklist

- [ ] Supabase project created and configured
- [ ] Database migrated with sample data
- [ ] Environment variables set in hosting platform
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Email authentication working
- [ ] Admin panel accessible
- [ ] All phone numbers clickable
- [ ] Contact forms working
- [ ] Equipment catalog loading
- [ ] User registration working

## Maintenance

### Content Updates:
- Equipment: Update via admin panel or database
- Pricing: Edit in admin panel
- Hours/Locations: Edit in code and redeploy
- Team: Edit `/app/team/page.tsx`

### Analytics Setup:
Add Google Analytics to track visitor behavior:

```typescript
// Add to app/layout.tsx
import Script from 'next/script'

// Add before </head>
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## Support

For technical issues:
- Check deployment logs in Vercel/Netlify dashboard
- Review Supabase logs for database issues
- Test locally with `npm run dev`

Your professional equipment rental website is now live! 🎉