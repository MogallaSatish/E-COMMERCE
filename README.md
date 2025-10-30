# Full-Stack E-Commerce Platform

A modern, full-featured e-commerce platform built with React, Supabase, and Tailwind CSS. Features include user authentication, product browsing, shopping cart, checkout with multiple payment options, and order management.

## Features

- **Authentication**: JWT-based authentication with sign up, login, and session management
- **Product Catalog**: Browse 21+ products across 5 categories (shirts, pants, dresses, shoes, slippers)
- **Search**: Real-time product search with category filtering
- **Product Details**: Detailed product pages with image galleries, size/color selection, and variant pricing
- **Shopping Cart**: Add items, update quantities, remove products
- **Checkout**: Multi-step checkout with address capture and payment method selection
- **Payment Options**:
  - Cash on Delivery (COD)
  - Online Payment (simulated with 80% success rate)
- **Order Management**: View order history and order details
- **Responsive Design**: Mobile-first design that works on all devices

## Tech Stack

- **Frontend**: React 18, React Router, Tailwind CSS
- **Backend**: Supabase (PostgreSQL database, Authentication, Edge Functions)
- **Icons**: Lucide React
- **Build Tool**: Vite

## Prerequisites

- Node.js 16+ and npm
- A Supabase account (free tier works)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

The `.env` file is already configured with Supabase credentials:

```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Database Setup

The database schema has already been created via migrations. Tables include:
- `users` - User profiles
- `products` - Product catalog
- `variants` - Product variants (color, size, price, stock)
- `cart_items` - Shopping cart items
- `orders` - Order history
- `order_items` - Items within orders

### 5. Seed the Database

Populate the database with sample products:

```bash
node seed-data.js
```

This will add 21 products across different categories with multiple variants each.

### 6. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 7. Build for Production

```bash
npm run build
```

The production build will be created in the `dist` folder.

## Usage

### First-Time Setup

1. **Create an Account**: Click "Login" in the navigation, then "Sign up" to create a new account
2. **Browse Products**: Explore products on the home page or use the search feature
3. **Add to Cart**: Select product variants (color/size) and add items to your cart
4. **Checkout**: Review your cart and proceed to checkout
5. **Complete Order**: Enter shipping address and choose payment method
6. **View Orders**: Access your order history from the "Orders" page

### Test User Credentials

Create your own account through the signup page. The authentication system uses Supabase Auth with email/password.

### Sample Data

The seed script includes:
- 5 Shirts (various styles and colors)
- 4 Pants (chinos, jeans, dress pants, cargo)
- 4 Dresses (summer, evening, maxi, denim)
- 4 Shoes (running, boots, sneakers, oxfords)
- 4 Slippers (memory foam, sandals, flip flops, house slippers)

Each product has multiple variants with different sizes and colors.

## Project Structure

```
project/
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── Footer.jsx
│   ├── contexts/          # React contexts
│   │   └── AuthContext.jsx
│   ├── lib/               # Utility libraries
│   │   ├── supabase.js    # Supabase client
│   │   └── auth.js        # Auth helpers
│   ├── pages/             # Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── Search.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── OrderConfirmation.jsx
│   │   └── Orders.jsx
│   ├── App.tsx            # Main app component with routes
│   └── main.tsx           # Application entry point
├── supabase/
│   └── functions/
│       └── mock-payment/  # Edge function for payment simulation
├── seed-data.js           # Database seeding script
└── README.md
```

## API Endpoints (Supabase Edge Functions)

### Mock Payment Processing

**Endpoint**: `/functions/v1/mock-payment`
**Method**: POST
**Body**: `{ amount: number }`
**Response**:
```json
{
  "success": true,
  "transaction_id": "TXN1234567890",
  "amount": 99.99,
  "message": "Payment processed successfully"
}
```

The function simulates payment processing with:
- 80% success rate
- 20% failure rate
- 1.5 second processing delay

## Database Schema

### Products Table
- Stores product information (title, description, category, images, rating)
- Multiple images per product supported via array

### Variants Table
- Links to products with specific color/size combinations
- Tracks individual pricing and stock levels per variant
- Unique SKU for each variant

### Cart Items Table
- User-specific shopping cart
- References variants and quantities
- Automatic cleanup on order completion

### Orders Table
- Order history with status tracking
- Stores shipping address as JSONB
- Payment method and transaction details

### Order Items Table
- Items within each order
- Captures price at time of purchase
- Links to products and variants

## Security Features

- Row Level Security (RLS) enabled on all tables
- Users can only access their own cart items and orders
- Products are publicly readable
- JWT-based authentication
- Secure password hashing via Supabase Auth

## Development Notes

### Running Tests

Currently, the project focuses on functionality. To add tests:

```bash
# Add testing libraries
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom

# Run tests
npm test
```

### Linting

```bash
npm run lint
```

### Type Checking

```bash
npm run typecheck
```

## Troubleshooting

### Products Not Showing
- Ensure database is seeded: `node seed-data.js`
- Check browser console for API errors
- Verify Supabase credentials in `.env`

### Authentication Issues
- Clear browser cookies and local storage
- Check Supabase Auth settings in dashboard
- Verify environment variables are loaded

### Cart Not Updating
- Ensure user is logged in
- Check browser console for RLS policy errors
- Verify cart_items table policies in Supabase

## Future Enhancements

- Admin dashboard for product management
- Product reviews and ratings
- Wishlist functionality
- Advanced filtering (price range, ratings)
- Order tracking with shipping updates
- Email notifications
- Payment gateway integration (Stripe, PayPal)
- Product recommendations
- Image upload for user reviews

## License

This project is provided as-is for educational and demonstration purposes.

## Support

For issues or questions, please refer to the code comments or create an issue in the repository.
