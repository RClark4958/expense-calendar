# Expense Calendar

Expense tracking calendar built with Cloudflare Pages and D1. Tracks monthly, annual, quarterly, and semiannual expenses.

## Stack

- **Frontend**: Vanilla JS, HTML, CSS
- **Backend**: Cloudflare Pages Functions
- **Database**: Cloudflare D1 (SQLite)
- **Hosting**: Cloudflare Pages

## Features

- Calendar view with expense indicators
- CRUD operations for expenses
- Multiple expense categories: monthly required, monthly elective, annual, quarterly, semiannual
- Summary totals
- Data migration from localStorage
- Responsive design

## Setup

### 1. Install

```bash
npm install
```

### 2. Create D1 Database

```bash
wrangler d1 create expense-calendar-db
```

Copy the database ID from output.

### 3. Configure

Update `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "expense-calendar-db"
database_id = "YOUR_DATABASE_ID"
```

### 4. Initialize Database

```bash
wrangler d1 execute expense-calendar-db --file=./schema.sql
```

### 5. Run Locally

```bash
npm run dev
```

Open http://localhost:8788

## Deploy

```bash
npm run deploy
```

Then in Cloudflare Pages:
1. Go to Settings → Functions → D1 database bindings
2. Add binding: `DB` → `expense-calendar-db`
3. Redeploy

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/expenses` | List all expenses |
| POST | `/api/expenses` | Create expense |
| PUT | `/api/expenses` | Update expense |
| DELETE | `/api/expenses?id=` | Delete expense |

## Database Schema

```sql
CREATE TABLE expenses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  amount REAL NOT NULL,
  category TEXT NOT NULL,
  day INTEGER,
  next_payment TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

Categories: `monthlyRequired`, `monthlyElective`, `annual`, `quarterly`, `semiannual`

## Project Structure

```
expense-calendar/
├── public/
│   ├── index.html      # Main app
│   └── migrate.html    # localStorage migration tool
├── functions/
│   └── api/
│       └── expenses.js # API endpoints
├── schema.sql          # Database schema
├── wrangler.toml       # Cloudflare config
└── package.json
```

## Development

```bash
npm run dev          # Local server
npm run db:create    # Create D1 database
npm run db:init      # Initialize schema
npm run db:seed      # Seed data
```

## Authentication (Optional)

Use Cloudflare Access:
1. Zero Trust → Access → Applications
2. Add self-hosted application
3. Set domain and access policy

## License

MIT
