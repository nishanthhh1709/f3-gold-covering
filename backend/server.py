#!/usr/bin/env python3
"""
F3 Gold Covering — Backend REST API & Static Storefront Server
Zero external dependencies (Python 3.9+ standard library only).

Features:
  - SQLite database (backend/f3_store.db) for products, orders, subscribers, admins & sessions
  - Secure admin authentication with salted PBKDF2-HMAC-SHA256 password hashing (260,000 rounds)
  - Constant-time password verification + random session tokens + per-IP brute-force cooldown
  - Full REST API for Storefront Orders, Launch Subscribers, Catalog, Sales Dashboard & Pending Lists
  - Built-in static file serving for the React frontend (optional when not using GitHub Pages)

Usage:
  1. Start server (auto-initializes SQLite DB and seeds catalog/sample orders):
       python backend/server.py
  2. Set or rotate admin credentials securely anytime:
       python backend/server.py --set-admin
  3. Optional environment variables:
       F3_ADMIN_USER   (initial admin username if DB has no admin yet)
       F3_ADMIN_PASS   (initial admin password if DB has no admin yet)
       F3_PORT         (default: 8000)
       F3_CORS_ORIGIN  (default: *, set to your GitHub Pages origin in production)
"""

import getpass
import hashlib
import hmac
import json
import mimetypes
import os
import secrets
import sqlite3
import sys
import time
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

BASE_DIR = Path(__file__).resolve().parent
SITE_ROOT = BASE_DIR.parent
DB_PATH = BASE_DIR / "f3_store.db"

IST = timezone(timedelta(hours=5, minutes=30))
LAUNCH_ISO = "2027-01-04T10:30:00+05:30"
SESSION_TTL_HOURS = 8
PBKDF2_ITERATIONS = 260_000
CORS_ORIGIN = os.environ.get("F3_CORS_ORIGIN", "*")

# Simple in-memory per-IP login failure tracking
LOGIN_ATTEMPTS: dict[str, list[float]] = {}
MAX_LOGIN_FAILS = 5
LOCKOUT_SECONDS = 60


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


def get_db() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def hash_password(password: str, salt_hex: str | None = None) -> tuple[str, str]:
    salt = bytes.fromhex(salt_hex) if salt_hex else secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PBKDF2_ITERATIONS)
    return digest.hex(), salt.hex()


def verify_password(password: str, stored_hash: str, salt_hex: str) -> bool:
    computed, _ = hash_password(password, salt_hex)
    return hmac.compare_digest(computed, stored_hash)


def init_db() -> None:
    conn = get_db()
    with conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS admins (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                salt TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS sessions (
                token TEXT PRIMARY KEY,
                admin_id INTEGER NOT NULL,
                expires_at TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS products (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                category TEXT NOT NULL,
                price INTEGER NOT NULL,
                mrp INTEGER NOT NULL,
                stock INTEGER NOT NULL DEFAULT 10,
                badge TEXT DEFAULT '',
                is_new_arrival INTEGER NOT NULL DEFAULT 0,
                image TEXT DEFAULT '',
                default_tone TEXT DEFAULT 'yellow',
                rating REAL DEFAULT 4.8,
                reviews INTEGER DEFAULT 0,
                description TEXT DEFAULT '',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                customer_name TEXT NOT NULL,
                phone TEXT NOT NULL,
                city TEXT DEFAULT '',
                address TEXT DEFAULT '',
                items_json TEXT NOT NULL,
                total_amount INTEGER NOT NULL,
                status TEXT NOT NULL DEFAULT 'Pending',
                source TEXT NOT NULL DEFAULT 'Website',
                notes TEXT DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS subscribers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                contact TEXT UNIQUE NOT NULL,
                created_at TEXT NOT NULL
            );
            """
        )

    # Seed products if empty
    if conn.execute("SELECT COUNT(*) FROM products").fetchone()[0] == 0:
        now = utc_now().isoformat()
        seed_products = [
            ("f3-antique-jhumka", "Antique Pearl-Drop Jhumka", "Earrings", 699, 999, 18, "Bestseller", 0, "./assets/prod-antique-jhumka.jpg", "antique", 4.9, 162),
            ("f3-coin-jhumka", "Temple Coin-Drop Hoop Jhumka", "Earrings", 839, 1199, 14, "NEW", 1, "./assets/prod-coin-jhumka.jpg", "yellow", 4.7, 73),
            ("f3-kemp-nath", "Bridal Kemp Pearl Nath", "Nose Ring", 449, 649, 12, "NEW", 1, "./assets/prod-nose-nath.jpg", "yellow", 4.9, 58),
            ("f3-floral-nose-pin", "Lotus Floral Gold Nose Ring", "Nose Ring", 299, 429, 25, "Daily Wear", 0, "./assets/prod-nose-pin.jpg", "yellow", 4.8, 41),
            ("f3-bridal-choker-set", "Royal Bridal Choker & Jhumka Set", "Necklace", 2799, 3999, 4, "Bridal", 0, "./assets/prod-bridal-set.jpg", "yellow", 4.9, 128),
            ("f3-kundan-choker", "Maharani Pearl Kundan Choker", "Necklace", 1959, 2799, 7, "Classic", 0, "./assets/prod-kundan-choker.jpg", "antique", 4.8, 94),
            ("f3-medallion-cuff", "Imperial Medallion Chain Bracelet", "Bracelet", 1119, 1599, 9, "NEW", 1, "./assets/prod-medallion-cuff.jpg", "yellow", 4.8, 61),
            ("f3-rosette-bracelet", "Heritage Rosette Tennis Bracelet", "Bracelet", 979, 1399, 3, "NEW", 1, "./assets/prod-rosette-bracelet.jpg", "rose", 4.9, 47),
            ("f3-ruby-kada", "Nakshi Ruby Filigree Kada Bangle", "Bangles", 1329, 1899, 8, "Signature", 0, "./assets/prod-ruby-kada.jpg", "antique", 5.0, 114),
            ("f3-temple-valaiyal", "Carved Temple Gold Bangles Pair", "Bangles", 1539, 2199, 6, "NEW", 1, "./assets/prod-temple-bangles.jpg", "antique", 4.9, 82),
            ("f3-lakshmi-tikka", "Antique Lakshmi Peacock Maang Tikka", "Tikkas", 629, 899, 5, "NEW", 1, "./assets/prod-tikka-lakshmi.jpg", "antique", 4.9, 66),
            ("f3-kundan-tikka", "Royal Kundan Pearl Chand Tikka", "Tikkas", 769, 1099, 11, "Bridal", 0, "./assets/prod-tikka-kundan.jpg", "yellow", 4.8, 54),
        ]
        with conn:
            conn.executemany(
                """
                INSERT INTO products
                  (id, title, category, price, mrp, stock, badge, is_new_arrival, image, default_tone, rating, reviews, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                [(*p, now) for p in seed_products],
            )

    # Seed realistic initial orders so the admin dashboard is immediately useful
    if conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == 0:
        now = datetime.now(IST)
        sample_orders = [
            ("F3-1041", "Priya Subramanian", "+91 98422 11042", "Coimbatore", "RS Puram, Coimbatore", [{"title": "Nakshi Ruby Filigree Kada Bangle", "category": "Bangles", "qty": 1, "price": 1329, "toneLabel": "Antique Matte", "size": "2.6"}], 1329, "Delivered", "Website", -6),
            ("F3-1042", "Meenakshi Sundaram", "+91 94431 20815", "Madurai", "Anna Nagar, Madurai", [{"title": "Antique Pearl-Drop Jhumka", "category": "Earrings", "qty": 2, "price": 699, "toneLabel": "Antique Matte"}, {"title": "Bridal Kemp Pearl Nath", "category": "Nose Ring", "qty": 1, "price": 449, "toneLabel": "22K Yellow Gold"}], 1847, "Shipped", "WhatsApp", -4),
            ("F3-1043", "Divya Krishnan", "+91 97908 33219", "Chennai", "Adyar, Chennai", [{"title": "Royal Bridal Choker & Jhumka Set", "category": "Necklace", "qty": 1, "price": 2799, "toneLabel": "22K Yellow Gold"}], 2799, "Confirmed", "Website", -2),
            ("F3-1044", "Kavitha Natarajan", "+91 98940 55102", "Salem", "Fairlands, Salem", [{"title": "Carved Temple Gold Bangles Pair", "category": "Bangles", "qty": 1, "price": 1539, "toneLabel": "Antique Matte", "size": "2.4"}, {"title": "Antique Lakshmi Peacock Maang Tikka", "category": "Tikkas", "qty": 1, "price": 629, "toneLabel": "Antique Matte"}], 2168, "Pending", "Website", -1),
            ("F3-1045", "Anitha Ramesh", "+91 90032 61288", "Erode", "Perundurai Road, Erode", [{"title": "Imperial Medallion Chain Bracelet", "category": "Bracelet", "qty": 1, "price": 1119, "toneLabel": "22K Yellow Gold"}], 1119, "Pending", "WhatsApp", 0),
            ("F3-1046", "Sangeetha Mohan", "+91 95661 44903", "Tiruppur", "Avinashi Road, Tiruppur", [{"title": "Temple Coin-Drop Hoop Jhumka", "category": "Earrings", "qty": 1, "price": 839, "toneLabel": "22K Yellow Gold"}, {"title": "Royal Kundan Pearl Chand Tikka", "category": "Tikkas", "qty": 1, "price": 769, "toneLabel": "22K Yellow Gold"}], 1608, "Pending", "Website", 0),
            ("F3-1047", "Lakshmi Narayanan", "+91 98430 77812", "Coimbatore", "Peelamedu, Coimbatore", [{"title": "Maharani Pearl Kundan Choker", "category": "Necklace", "qty": 1, "price": 1959, "toneLabel": "Antique Matte"}], 1959, "Delivered", "Showroom", -8),
        ]
        with conn:
            for oid, cname, phone, city, addr, items, total, status, source, day_offset in sample_orders:
                ts = (now + timedelta(days=day_offset)).isoformat()
                conn.execute(
                    """
                    INSERT INTO orders
                      (id, customer_name, phone, city, address, items_json, total_amount, status, source, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (oid, cname, phone, city, addr, json.dumps(items), total, status, source, ts, ts),
                )

    # Ensure an admin account exists (from env vars or generated one-time credential printed once)
    if conn.execute("SELECT COUNT(*) FROM admins").fetchone()[0] == 0:
        env_user = os.environ.get("F3_ADMIN_USER", "admin").strip()
        env_pass = os.environ.get("F3_ADMIN_PASS")
        generated = False
        if not env_pass:
            env_pass = secrets.token_urlsafe(12)
            generated = True
        pw_hash, salt_hex = hash_password(env_pass)
        with conn:
            conn.execute(
                "INSERT INTO admins (username, password_hash, salt, created_at) VALUES (?, ?, ?, ?)",
                (env_user, pw_hash, salt_hex, utc_now().isoformat()),
            )
        if generated:
            print("=" * 64)
            print("  F3 ADMIN ACCOUNT INITIALIZED (save these credentials now!)")
            print(f"  Username : {env_user}")
            print(f"  Password : {env_pass}")
            print("  Change anytime with: python backend/server.py --set-admin")
            print("=" * 64)

    conn.close()


def set_admin_cli() -> None:
    init_db()
    username = input("New admin username [admin]: ").strip() or "admin"
    while True:
        password = getpass.getpass("New admin password (min 8 chars): ")
        if len(password) < 8:
            print("Password must be at least 8 characters.")
            continue
        confirm = getpass.getpass("Confirm password: ")
        if password != confirm:
            print("Passwords do not match. Try again.")
            continue
        break
    pw_hash, salt_hex = hash_password(password)
    conn = get_db()
    with conn:
        existing = conn.execute("SELECT id FROM admins WHERE username = ?", (username,)).fetchone()
        if existing:
            conn.execute(
                "UPDATE admins SET password_hash = ?, salt = ? WHERE id = ?",
                (pw_hash, salt_hex, existing["id"]),
            )
            conn.execute("DELETE FROM sessions WHERE admin_id = ?", (existing["id"],))
        else:
            conn.execute(
                "INSERT INTO admins (username, password_hash, salt, created_at) VALUES (?, ?, ?, ?)",
                (username, pw_hash, salt_hex, utc_now().isoformat()),
            )
    conn.close()
    print(f"Admin credentials saved securely for '{username}'.")


def row_to_product(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "title": row["title"],
        "category": row["category"],
        "price": row["price"],
        "mrp": row["mrp"],
        "stock": row["stock"],
        "badge": row["badge"],
        "isNewArrival": bool(row["is_new_arrival"]),
        "image": row["image"],
        "defaultTone": row["default_tone"],
        "rating": row["rating"],
        "reviews": row["reviews"],
        "description": row["description"],
    }


def row_to_order(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "customerName": row["customer_name"],
        "phone": row["phone"],
        "city": row["city"],
        "address": row["address"],
        "items": json.loads(row["items_json"]),
        "totalAmount": row["total_amount"],
        "status": row["status"],
        "source": row["source"],
        "notes": row["notes"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
    }


class F3RequestHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        sys.stdout.write(f"[{datetime.now(IST).strftime('%H:%M:%S')}] {self.address_string()} - {format % args}\n")

    def _send_cors(self) -> None:
        self.send_header("Access-Control-Allow-Origin", CORS_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")

    def _send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self._send_cors()
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or 0)
        if length <= 0 or length > 1_048_576:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def _get_authenticated_admin(self) -> sqlite3.Row | None:
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return None
        token = auth[7:].strip()
        if not token:
            return None
        conn = get_db()
        row = conn.execute(
            """
            SELECT a.id, a.username, s.expires_at
            FROM sessions s JOIN admins a ON a.id = s.admin_id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()
        conn.close()
        if not row:
            return None
        if datetime.fromisoformat(row["expires_at"]) <= utc_now():
            return None
        return row

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            return self._send_json(200, {
                "status": "ok",
                "service": "F3 Gold Covering API",
                "launchDateISO": LAUNCH_ISO,
                "serverTimeIST": datetime.now(IST).isoformat(),
            })

        if path == "/api/products":
            conn = get_db()
            rows = conn.execute("SELECT * FROM products ORDER BY rowid ASC").fetchall()
            conn.close()
            return self._send_json(200, {"products": [row_to_product(r) for r in rows]})

        if path == "/api/admin/dashboard":
            admin = self._get_authenticated_admin()
            if not admin:
                return self._send_json(401, {"error": "Unauthorized. Please log in."})
            conn = get_db()
            orders = [row_to_order(r) for r in conn.execute("SELECT * FROM orders ORDER BY created_at DESC").fetchall()]
            products = [row_to_product(r) for r in conn.execute("SELECT * FROM products ORDER BY stock ASC").fetchall()]
            subs_count = conn.execute("SELECT COUNT(*) FROM subscribers").fetchone()[0]
            conn.close()

            valid_orders = [o for o in orders if o["status"] != "Cancelled"]
            total_sales = sum(o["totalAmount"] for o in valid_orders)
            pending = [o for o in orders if o["status"] == "Pending"]
            confirmed = [o for o in orders if o["status"] == "Confirmed"]
            shipped = [o for o in orders if o["status"] == "Shipped"]
            delivered = [o for o in orders if o["status"] == "Delivered"]
            low_stock = [p for p in products if p["stock"] <= 5]

            cat_sales: dict[str, int] = {}
            for order in valid_orders:
                for item in order["items"]:
                    cat = item.get("category", "Other")
                    cat_sales[cat] = cat_sales.get(cat, 0) + int(item.get("price", 0)) * int(item.get("qty", 1))

            return self._send_json(200, {
                "admin": {"username": admin["username"]},
                "metrics": {
                    "totalSales": total_sales,
                    "totalOrders": len(orders),
                    "pendingCount": len(pending),
                    "confirmedCount": len(confirmed),
                    "shippedCount": len(shipped),
                    "deliveredCount": len(delivered),
                    "lowStockCount": len(low_stock),
                    "subscribersCount": subs_count,
                },
                "salesByCategory": [
                    {"category": k, "amount": v}
                    for k, v in sorted(cat_sales.items(), key=lambda kv: kv[1], reverse=True)
                ],
                "pendingOrders": pending,
                "recentOrders": orders,
                "lowStockProducts": low_stock,
                "products": products,
            })

        if path == "/api/admin/orders":
            if not self._get_authenticated_admin():
                return self._send_json(401, {"error": "Unauthorized"})
            qs = parse_qs(parsed.query)
            status_filter = qs.get("status", [None])[0]
            conn = get_db()
            if status_filter and status_filter != "All":
                rows = conn.execute(
                    "SELECT * FROM orders WHERE status = ? ORDER BY created_at DESC", (status_filter,)
                ).fetchall()
            else:
                rows = conn.execute("SELECT * FROM orders ORDER BY created_at DESC").fetchall()
            conn.close()
            return self._send_json(200, {"orders": [row_to_order(r) for r in rows]})

        if path.startswith("/api/"):
            return self._send_json(404, {"error": "Endpoint not found"})

        # Serve static storefront files from SITE_ROOT
        return self._serve_static(path)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        try:
            body = self._read_json()
        except json.JSONDecodeError:
            return self._send_json(400, {"error": "Invalid JSON body"})

        if path == "/api/admin/login":
            ip = self.address_string()
            now_ts = time.time()
            recent_fails = [t for t in LOGIN_ATTEMPTS.get(ip, []) if now_ts - t < LOCKOUT_SECONDS]
            if len(recent_fails) >= MAX_LOGIN_FAILS:
                return self._send_json(429, {"error": f"Too many failed attempts. Please wait {LOCKOUT_SECONDS} seconds."})

            username = str(body.get("username", "")).strip()
            password = str(body.get("password", ""))
            if not username or not password:
                return self._send_json(400, {"error": "Username and password are required."})

            conn = get_db()
            admin = conn.execute("SELECT * FROM admins WHERE username = ?", (username,)).fetchone()
            if not admin or not verify_password(password, admin["password_hash"], admin["salt"]):
                conn.close()
                recent_fails.append(now_ts)
                LOGIN_ATTEMPTS[ip] = recent_fails
                return self._send_json(401, {"error": "Invalid username or password."})

            # Clear failed attempts and issue random session token
            LOGIN_ATTEMPTS.pop(ip, None)
            token = secrets.token_urlsafe(32)
            expires = (utc_now() + timedelta(hours=SESSION_TTL_HOURS)).isoformat()
            with conn:
                conn.execute(
                    "INSERT INTO sessions (token, admin_id, expires_at, created_at) VALUES (?, ?, ?, ?)",
                    (token, admin["id"], expires, utc_now().isoformat()),
                )
            conn.close()
            return self._send_json(200, {
                "token": token,
                "username": admin["username"],
                "expiresAt": expires,
            })

        if path == "/api/admin/logout":
            auth = self.headers.get("Authorization", "")
            if auth.startswith("Bearer "):
                token = auth[7:].strip()
                conn = get_db()
                with conn:
                    conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
                conn.close()
            return self._send_json(200, {"ok": True})

        if path == "/api/orders":
            cname = str(body.get("customerName", "")).strip()
            phone = str(body.get("phone", "")).strip()
            items = body.get("items", [])
            if not cname or not phone or not isinstance(items, list) or len(items) == 0:
                return self._send_json(400, {"error": "Customer name, phone, and at least one item are required."})

            total = sum(int(i.get("price", 0)) * int(i.get("qty", 1)) for i in items)
            oid = f"F3-{secrets.randbelow(9000) + 1000}"
            ts = datetime.now(IST).isoformat()
            conn = get_db()
            with conn:
                conn.execute(
                    """
                    INSERT INTO orders
                      (id, customer_name, phone, city, address, items_json, total_amount, status, source, notes, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending', ?, ?, ?, ?)
                    """,
                    (
                        oid,
                        cname,
                        phone,
                        str(body.get("city", "")).strip(),
                        str(body.get("address", "")).strip(),
                        json.dumps(items),
                        total,
                        str(body.get("source", "Website")).strip() or "Website",
                        str(body.get("notes", "")).strip(),
                        ts,
                        ts,
                    ),
                )
            conn.close()
            return self._send_json(201, {"orderId": oid, "status": "Pending", "totalAmount": total})

        if path == "/api/subscribers":
            contact = str(body.get("contact", "")).strip()
            if not contact or len(contact) < 5:
                return self._send_json(400, {"error": "Please enter a valid phone number or email."})
            conn = get_db()
            try:
                with conn:
                    conn.execute(
                        "INSERT OR IGNORE INTO subscribers (contact, created_at) VALUES (?, ?)",
                        (contact, utc_now().isoformat()),
                    )
            finally:
                conn.close()
            return self._send_json(201, {"ok": True, "message": "You will be notified at launch!"})

        if path == "/api/admin/products":
            if not self._get_authenticated_admin():
                return self._send_json(401, {"error": "Unauthorized"})
            title = str(body.get("title", "")).strip()
            category = str(body.get("category", "")).strip()
            if not title or not category:
                return self._send_json(400, {"error": "Title and category are required."})
            pid = f"f3-{secrets.token_hex(4)}"
            price = max(1, int(body.get("price", 0)))
            mrp = max(price, int(body.get("mrp", price)))
            stock = max(0, int(body.get("stock", 10)))
            conn = get_db()
            with conn:
                conn.execute(
                    """
                    INSERT INTO products
                      (id, title, category, price, mrp, stock, badge, is_new_arrival, image, default_tone, description, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        pid,
                        title,
                        category,
                        price,
                        mrp,
                        stock,
                        str(body.get("badge", "NEW")).strip(),
                        1 if body.get("isNewArrival", True) else 0,
                        str(body.get("image", "./assets/prod-antique-jhumka.jpg")).strip(),
                        str(body.get("defaultTone", "yellow")).strip(),
                        str(body.get("description", "")).strip(),
                        utc_now().isoformat(),
                    ),
                )
            row = conn.execute("SELECT * FROM products WHERE id = ?", (pid,)).fetchone()
            conn.close()
            return self._send_json(201, {"product": row_to_product(row)})

        return self._send_json(404, {"error": "Endpoint not found"})

    def do_PATCH(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if not self._get_authenticated_admin():
            return self._send_json(401, {"error": "Unauthorized"})

        try:
            body = self._read_json()
        except json.JSONDecodeError:
            return self._send_json(400, {"error": "Invalid JSON body"})

        if path.startswith("/api/admin/orders/"):
            oid = path.split("/")[-1]
            new_status = str(body.get("status", "")).strip()
            allowed = {"Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"}
            if new_status not in allowed:
                return self._send_json(400, {"error": f"Status must be one of: {', '.join(sorted(allowed))}"})
            conn = get_db()
            with conn:
                cur = conn.execute(
                    "UPDATE orders SET status = ?, updated_at = ? WHERE id = ?",
                    (new_status, datetime.now(IST).isoformat(), oid),
                )
            if cur.rowcount == 0:
                conn.close()
                return self._send_json(404, {"error": "Order not found"})
            row = conn.execute("SELECT * FROM orders WHERE id = ?", (oid,)).fetchone()
            conn.close()
            return self._send_json(200, {"order": row_to_order(row)})

        if path.startswith("/api/admin/products/"):
            pid = path.split("/")[-1]
            fields = []
            vals = []
            if "stock" in body:
                fields.append("stock = ?")
                vals.append(max(0, int(body["stock"])))
            if "price" in body:
                fields.append("price = ?")
                vals.append(max(1, int(body["price"])))
            if "isNewArrival" in body:
                fields.append("is_new_arrival = ?")
                vals.append(1 if body["isNewArrival"] else 0)
            if not fields:
                return self._send_json(400, {"error": "No editable fields provided."})
            vals.append(pid)
            conn = get_db()
            with conn:
                cur = conn.execute(f"UPDATE products SET {', '.join(fields)} WHERE id = ?", vals)
            if cur.rowcount == 0:
                conn.close()
                return self._send_json(404, {"error": "Product not found"})
            row = conn.execute("SELECT * FROM products WHERE id = ?", (pid,)).fetchone()
            conn.close()
            return self._send_json(200, {"product": row_to_product(row)})

        return self._send_json(404, {"error": "Endpoint not found"})

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path
        if not self._get_authenticated_admin():
            return self._send_json(401, {"error": "Unauthorized"})
        if path.startswith("/api/admin/products/"):
            pid = path.split("/")[-1]
            conn = get_db()
            with conn:
                cur = conn.execute("DELETE FROM products WHERE id = ?", (pid,))
            conn.close()
            if cur.rowcount == 0:
                return self._send_json(404, {"error": "Product not found"})
            return self._send_json(200, {"deleted": pid})
        return self._send_json(404, {"error": "Endpoint not found"})

    def _serve_static(self, req_path: str) -> None:
        rel = "index.html" if req_path in ("/", "") else req_path.lstrip("/")
        target = (SITE_ROOT / rel).resolve()
        if not str(target).startswith(str(SITE_ROOT.resolve())) or not target.is_file():
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b"Not Found")
            return
        mime, _ = mimetypes.guess_type(str(target))
        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def main() -> None:
    if "--set-admin" in sys.argv:
        set_admin_cli()
        return

    init_db()
    port = int(os.environ.get("F3_PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), F3RequestHandler)
    print(f"F3 Gold Covering backend listening on http://127.0.0.1:{port}")
    print(f"  Storefront : http://127.0.0.1:{port}/")
    print(f"  Admin Page : http://127.0.0.1:{port}/#admin")
    print(f"  API Health : http://127.0.0.1:{port}/api/health")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down F3 backend.")
        server.server_close()


if __name__ == "__main__":
    main()
