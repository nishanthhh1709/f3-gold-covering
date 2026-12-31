# F3 Gold Covering — Python Backend

A lightweight, **zero-dependency Python 3 + SQLite** backend powering:
- Secure Admin login (`PBKDF2-HMAC-SHA256` salted password hashing + expiring session tokens + brute-force cooldown)
- Sales Dashboard KPIs, revenue by category, pending orders list, and low-stock alerts
- Live order submission from the storefront Cart Drawer (`POST /api/orders`)
- Product catalog management (`GET/POST/PATCH/DELETE`)
- Launch-page notify-me subscriber storage (`POST /api/subscribers`)

## Run Locally

1. Install Python 3.9+ if not already installed:
   ```powershell
   winget install --id Python.Python.3.12 -e --source winget
   ```
2. Set your own secure admin username and password:
   ```powershell
   cd "c:\Users\Siraj\Downloads\website F3"
   python backend/server.py --set-admin
   ```
3. Start the server:
   ```powershell
   python backend/server.py
   ```
4. Open:
   - Storefront / Coming Soon: `http://127.0.0.1:8000/`
   - Secure Admin Dashboard: `http://127.0.0.1:8000/#admin`
   - API Health Check: `http://127.0.0.1:8000/api/health`

## Hosting With GitHub Pages

GitHub Pages **only hosts static frontend files** (HTML/CSS/JS/images) and cannot execute Python.
To run both in production:
1. Keep the React frontend hosted on **GitHub Pages**.
2. Deploy `backend/server.py` on any Python host (Render, Railway, PythonAnywhere, or a VPS) and set environment variables:
   - `F3_ADMIN_USER` — your admin username
   - `F3_ADMIN_PASS` — your strong admin password
   - `F3_CORS_ORIGIN` — your GitHub Pages URL (e.g. `https://<username>.github.io`)
3. Set `apiBaseUrl` inside `src/data/storeData.js` to your live backend URL (for example `https://f3-api.onrender.com`).

## Endpoints

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server status & launch time |
| `GET` | `/api/products` | Public | Live product catalog |
| `POST` | `/api/orders` | Public | Save customer order (`Pending`) |
| `POST` | `/api/subscribers` | Public | Save Coming Soon notification contact |
| `POST` | `/api/admin/login` | Public | Authenticate admin, returns Bearer token |
| `POST` | `/api/admin/logout` | Admin | Revoke session token |
| `GET` | `/api/admin/dashboard` | Admin | Sales KPIs, category chart, pending & recent orders |
| `GET` | `/api/admin/orders?status=` | Admin | Filter orders by status |
| `PATCH` | `/api/admin/orders/<id>` | Admin | Update order status |
| `POST` | `/api/admin/products` | Admin | Add product |
| `PATCH` | `/api/admin/products/<id>` | Admin | Update stock / price / New Arrival flag |
| `DELETE` | `/api/admin/products/<id>` | Admin | Remove product |
