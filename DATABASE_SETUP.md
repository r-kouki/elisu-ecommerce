# Database Setup Instructions

## Quick Setup

1. Open your [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste the entire contents of `setup-database.sql`
6. Click **Run** or press `Ctrl+Enter`
7. Wait for the "Database setup complete!" message
8. Do the same with `access-rules.sql`. It works on a new or an existing database
9. Add yourself as admin (see below)

## Add an Admin

Create the account in **Authentication** → **Users**, then run:

```sql
INSERT INTO admin_users (user_id)
SELECT id FROM auth.users WHERE email = 'you@example.com';
```

Admins can only be added or removed from the SQL Editor.

## What Gets Created

### Tables

1. **leads** - Captures emails/phones from entry gate and contact forms
2. **drops** - Product collection releases (e.g., Summer 2025, Winter 2025)
3. **products** - Individual clothing items within drops
4. **orders** - Customer orders with delivery details
5. **contacts** - Messages from the contact form
6. **workshops** - Sustainability workshops and events

### Security (RLS Policies)

All tables have Row Level Security enabled with these policies:

- **Public users can:**
  - View all drops, products, and workshops
  - Submit leads, orders, and contact messages

- **Signed-in customers can also:**
  - View their own orders

- **Admins (listed in `admin_users`) can:**
  - View all data
  - Manage orders, drops, products, and workshops

### Sample Data

The script includes:

- 1 active drop: "Summer Collection 2025"
- 3 sample products:
  - Classic Cotton Tee (45 TND)
  - Essential Hoodie (85 TND)
  - Cargo Pants (75 TND)
- 1 upcoming workshop: "Zero-Waste Fashion Workshop"

## Verify Setup

After running the script, verify tables were created:

1. Go to **Table Editor** in Supabase
2. You should see 6 tables listed
3. Click on **products** - you should see 3 sample products
4. Click on **drops** - you should see 1 active drop

## Customize Sample Data

### Update Product Images

```sql
UPDATE products
SET image_url = 'https://your-actual-image-url.com/product.jpg'
WHERE name = 'Classic Cotton Tee';
```

### Change Prices

```sql
UPDATE products
SET price = 50
WHERE name = 'Classic Cotton Tee';
```

### Mark Products as Sold Out

```sql
UPDATE products
SET is_sold_out = true
WHERE name = 'Essential Hoodie';
```

### Add New Drop

```sql
INSERT INTO drops (name, slug, description, drop_date, is_active)
VALUES (
  'Fall Collection 2025',
  'fall-2025',
  'Cozy pieces for autumn',
  '2025-09-01',
  false
);
```

### Add Products to New Drop

```sql
-- First, get your drop ID
SELECT id, name FROM drops;

-- Then insert product (replace DROP_ID with actual ID from above)
INSERT INTO products (
  drop_id,
  name,
  description,
  price,
  sizes,
  image_url,
  badges
)
VALUES (
  'DROP_ID_HERE',
  'Oversized Crewneck',
  'Relaxed fit cotton crewneck',
  65,
  ARRAY['S', 'M', 'L', 'XL', 'XXL'],
  'https://images.pexels.com/photos/example.jpg',
  ARRAY['Unisex', 'Oversized']
);
```

## Managing Orders

View orders from customers:

```sql
SELECT
  o.id,
  o.full_name,
  o.phone,
  o.email,
  p.name as product_name,
  o.size,
  o.quantity,
  o.governorate,
  o.status,
  o.created_at
FROM orders o
JOIN products p ON o.product_id = p.id
ORDER BY o.created_at DESC;
```

Update order status:

```sql
UPDATE orders
SET status = 'confirmed'
WHERE id = 'ORDER_ID_HERE';
```

Possible status values:
- `pending` - Just received
- `confirmed` - Confirmed and ready to ship
- `shipped` - Out for delivery
- `delivered` - Successfully delivered
- `cancelled` - Order cancelled

## Backup Your Data

Always backup before making major changes:

1. Go to **Database** → **Backups** in Supabase
2. Enable automatic backups
3. Or manually export tables via **Table Editor** → **Export to CSV**

## Troubleshooting

### "relation already exists" errors

This is fine - it means tables already exist. The script uses `IF NOT EXISTS` to safely skip existing tables.

### RLS policy errors

Run `access-rules.sql` again. It drops and recreates every policy.

### No sample data showing

Check if data was inserted:

```sql
SELECT * FROM drops;
SELECT * FROM products;
```

If empty, manually run the INSERT statements from `setup-database.sql`.

---

**Need help?** Check the [Supabase Documentation](https://supabase.com/docs)
