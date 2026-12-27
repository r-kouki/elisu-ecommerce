# ELISU - Eco-Friendly Clothing Brand

A production-ready full-stack e-commerce web application for ELISU, Tunisia's first eco-friendly clothing brand.

## Features

- **Entry Gate**: Lead capture system for email/phone collection
- **Product Drops**: Dynamic product catalog with active and past drops
- **Cash on Delivery**: Complete order flow without online payment processing
- **Zero-Waste Philosophy**: Emphasis on sustainability and local artisans
- **Mint Plant Gift**: Every order includes soil + mint plant symbolizing growth
- **Workshops**: Sustainability workshops section
- **Contact System**: Integrated contact form with lead tracking
- **Mobile-First Design**: Fully responsive across all devices

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Ready for Vercel

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

The `.env` file should already contain your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy the contents of `setup-database.sql`
4. Paste and run it in the SQL Editor
5. Do the same with `access-rules.sql`, which sets up the RLS policies
6. Add yourself as admin, as described in `DATABASE_SETUP.md`

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## Database Schema

### Tables

- **leads**: Email/phone captures from entry gate and contact form
- **drops**: Product collection releases
- **products**: Individual clothing items
- **orders**: Customer orders (cash on delivery)
- **contacts**: Contact form submissions
- **workshops**: Sustainability workshops

### Security

All tables use Row Level Security (RLS):
- Public users can view products, drops, and workshops
- Public users can submit orders, leads, and contacts
- Signed-in customers can view their own orders
- Admins (listed in `admin_users`) can manage all data

## Routes

- `/` - Entry gate with lead capture
- `/home` - Main landing page with all sections
- `*` - Redirects to entry gate

## Key Components

- **EntryGate**: First-time visitor lead capture
- **Hero**: Main hero section with CTA
- **Story**: How it works section
- **Impact**: Zero-waste mission
- **Drops**: Product catalog (active and past)
- **ProductCard**: Individual product display
- **OrderModal**: Complete checkout flow
- **PlantWorkshops**: Care guide and workshops
- **Community**: Testimonials and social proof
- **Footer**: Contact form and brand info

## Customization

### Content

Edit `src/constants/content.ts` to update:
- Brand information
- Taglines and copy
- Story steps
- Impact features
- Testimonials
- Social media links

### Colors

The brand uses a green color palette:
- Primary green: `#00C853`
- Dark green: `#004D40`
- Light green: `#B9F6CA`
- Off-white: `#F4F7ED`
- Text: `#050505`

Update these in Tailwind classes throughout components.

### Sample Data

The `setup-database.sql` script includes sample data:
- 1 active drop (Summer Collection 2025)
- 3 sample products
- 1 upcoming workshop

Replace with real data through Supabase dashboard or SQL.

## Tunisian Governorates

The order form includes all 24 Tunisian governorates for delivery address selection.

## Future Enhancements

- Admin dashboard for order management
- Email/SMS notifications
- Payment gateway integration (optional)
- Product image gallery
- Size guide
- Customer reviews
- Newsletter system
- Instagram feed integration

## Support

For questions or issues, contact the development team.

---

**Made with 💚 in Tunisia**
