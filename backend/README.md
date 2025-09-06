# Gift Hub Backend

## Setup
1. Install dependencies: npm install
2. Set .env variables.
3. Run: npm start

## APIs
- Auth: /api/auth/register, /api/auth/login
- Products: /api/products (GET all, POST create), /api/products/:id (GET one)
- Cart: /api/cart (GET, POST add)
- Orders: /api/orders (POST create), /api/orders/:id/pay (PUT pay), /api/orders/:id (GET one)

For payments, integrate Stripe.js in frontend to get token before calling /pay.