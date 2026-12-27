# Deployment Guide

## Prerequisites

1. Supabase project set up
2. Vercel account (or any hosting platform)

## Step 1: Database Setup

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy the entire contents of `setup-database.sql`
4. Paste and execute in the SQL Editor
5. Do the same with `access-rules.sql`
6. Verify all tables were created successfully

## Step 2: Environment Variables

Your `.env` file should already have:

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

## Step 3: Deploy to Vercel

### Option A: Using Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click "Deploy"

## Step 4: Verify Deployment

1. Visit your deployed URL
2. Test the entry gate form
3. Navigate to /home
4. Test a product order (it will work even without products in DB due to graceful handling)

## Step 5: Add Real Data

### Add a Drop

In Supabase SQL Editor:

```sql
INSERT INTO drops (name, slug, description, drop_date, is_active)
VALUES (
  'Winter Collection 2025',
  'winter-2025',
  'Warm, sustainable pieces for cold days',
  '2025-12-01',
  true
);
```

### Add Products

```sql
-- Get the drop ID first
SELECT id FROM drops WHERE slug = 'winter-2025';

-- Then insert products
INSERT INTO products (drop_id, name, description, price, sizes, image_url, badges)
VALUES (
  'YOUR_DROP_ID_HERE',
  'Premium Hoodie',
  'Heavyweight cotton hoodie',
  85,
  ARRAY['S', 'M', 'L', 'XL'],
  'https://your-image-url.com',
  ARRAY['Limited', 'Unisex']
);
```

### Add Workshops

```sql
INSERT INTO workshops (title, description, date, location, status)
VALUES (
  'Sustainable Fashion Workshop',
  'Learn about zero-waste fashion',
  '2025-08-15 14:00:00+00',
  'Tunis',
  'upcoming'
);
```

## Image Hosting

For product images, use:
- [Pexels](https://www.pexels.com) - Free stock photos
- [Cloudinary](https://cloudinary.com) - Free tier available
- [Supabase Storage](https://supabase.com/docs/guides/storage) - Integrated solution

## Domain Setup

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## Monitoring Orders

Access your Supabase dashboard:
1. Go to **Table Editor**
2. Select **orders** table
3. View all customer orders
4. Update `status` field as needed (pending → confirmed → shipped → delivered)

## Email Notifications (Optional Future Enhancement)

Consider setting up:
- [Resend](https://resend.com) - Email API
- [Twilio](https://www.twilio.com) - SMS notifications
- Supabase Edge Functions for webhooks

## Security Checklist

- ✅ RLS policies are enabled on all tables
- ✅ Anon key is used (not service role key)
- ✅ Sensitive operations require authentication
- ✅ Environment variables are properly set

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Check Supabase logs in dashboard
3. Verify environment variables are set correctly
4. Ensure database tables and policies are created

---

**Your ELISU e-commerce site is now live! 🌱**
