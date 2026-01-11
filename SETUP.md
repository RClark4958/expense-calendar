# 🚀 Quick Setup Guide

Follow these steps to deploy your Expense Calendar to Cloudflare Pages with D1.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Create D1 Database

```bash
npx wrangler d1 create expense-calendar-db
```

**Important:** Copy the `database_id` from the output!

Example output:
```
✅ Successfully created DB 'expense-calendar-db'!

[[d1_databases]]
binding = "DB"
database_name = "expense-calendar-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"  ← Copy this!
```

## Step 3: Update Configuration

Open `wrangler.toml` and replace `YOUR_DATABASE_ID_HERE` with your database ID:

```toml
[[d1_databases]]
binding = "DB"
database_name = "expense-calendar-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"  # ← Paste here
```

## Step 4: Initialize Database

```bash
npx wrangler d1 execute expense-calendar-db --file=./schema.sql --local
npx wrangler d1 execute expense-calendar-db --file=./seed.sql --local
```

## Step 5: Test Locally

```bash
npm run dev
```

Visit http://localhost:8788 - you should see your expense calendar!

## Step 6: Deploy to Cloudflare Pages

### Option A: Via Wrangler CLI

```bash
npx wrangler pages deploy public
```

### Option B: Via GitHub (Recommended)

1. **Create GitHub repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Expense Calendar"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/expense-calendar.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages:**
   - Go to https://dash.cloudflare.com
   - Navigate to **Workers & Pages**
   - Click **Create Application** → **Pages** → **Connect to Git**
   - Select your repository
   - Build settings:
     - Build command: (leave empty)
     - Build output directory: `public`
   - Click **Save and Deploy**

## Step 7: Bind D1 to Production

1. In Cloudflare Dashboard, go to your Pages project
2. Navigate to **Settings** → **Functions**
3. Scroll to **D1 database bindings**
4. Click **Add binding**:
   - Variable name: `DB`
   - D1 database: Select `expense-calendar-db`
5. Click **Save**

## Step 8: Initialize Production Database

```bash
npx wrangler d1 execute expense-calendar-db --remote --file=./schema.sql
npx wrangler d1 execute expense-calendar-db --remote --file=./seed.sql
```

## Step 9: Test Production

Visit your Pages URL (e.g., `your-project.pages.dev`) and verify everything works!

## Optional: Add Authentication

1. Go to **Zero Trust** → **Access** → **Applications**
2. Click **Add an application** → **Self-hosted**
3. Configure:
   - Application name: Expense Calendar
   - Domain: your-app.pages.dev
4. Add policy to allow your email
5. Save

## 🎉 Done!

Your expense calendar is now live and synced to the cloud!

## Troubleshooting

### "Cannot find module 'wrangler'"
```bash
npm install -g wrangler
```

### "Database binding not found"
- Double-check the binding name is `DB` (case-sensitive)
- Verify D1 database is bound in Pages settings
- Redeploy your Pages project after binding

### "Table expenses does not exist"
```bash
# Run schema.sql on your database
npx wrangler d1 execute expense-calendar-db --remote --file=./schema.sql
```

## Next Steps

- Visit `/migrate.html` to import data from the old localStorage version
- Customize colors and styles in `public/index.html`
- Add more features!

---

Need help? Check the main [README.md](./README.md) or open an issue on GitHub.
