# Leruo Lux Scents — REST API Documentation

All endpoints accept and return JSON payloads.

## 1. Authentication & Customer Marketing Profiles
- **`POST /api/auth/register`**
  - Body: `{ "email": "client@example.co.za", "password": "StrongPassword123", "marketingOptIn": true }`
  - Hashes password with `bcryptjs`, stores `marketingOptIn` preference for email campaigns, and generates a verification token.
- **`GET /api/auth/verify?token=<token>`**
  - Marks the customer account as verified (`isVerified: true`).
- **`POST /api/auth/login`**
  - Body: `{ "email": "client@example.co.za", "password": "StrongPassword123" }`
  - Returns a 7-day signed JWT and user profile.

## 2. Fragrance Catalog
- **`GET /api/products?category=FEMME|HOMME|UNISEX`**
  - Returns sorted fragrance catalog items filtered optionally by audience category.

## 3. PayFast Checkout & ITN Webhook
- **`POST /api/payments/checkout`**
  - Creates a `PENDING` order in PostgreSQL, computes the MD5 PayFast signature, and returns `{ orderId, payfastUrl, payload }`.
- **`POST /api/payments/payfast-itn`**
  - Asynchronous Instant Transaction Notification (ITN) webhook called by PayFast servers to verify payment signature and transition order status to `PAID`.
