# SKart - Multi-Vendor E-Commerce Marketplace

<div align="center">

![SKart](https://img.shields.io/badge/SKart-Marketplace-orange?style=for-the-badge)
![Django](https://img.shields.io/badge/Django-5.2.9-green?style=flat-square&logo=django)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?style=flat-square&logo=postgresql)
![Redis](https://img.shields.io/badge/Redis-7-red?style=flat-square&logo=redis)

**A modern multi-vendor marketplace platform for authentic Indian ethnic wear, jewelry, and handicrafts**

[Features](#-features) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [API Documentation](#-api-documentation) • [Frontend](#-frontend) • [Deployment](#-deployment)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Backend](#-backend)
  - [Django Apps](#django-apps)
  - [Models](#models)
  - [API Endpoints](#api-endpoints)
- [Frontend](#-frontend)
  - [Pages](#pages)
  - [Components](#components)
  - [State Management](#state-management)
- [Database Schema](#-database-schema)
- [Configuration](#-configuration)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## 🎯 Overview

**SKart** is a full-stack multi-vendor e-commerce marketplace built with Django REST Framework and Next.js. It enables multiple vendors to list and sell their products (primarily Indian ethnic wear, jewelry, and handicrafts) through a unified platform. The platform handles the complete e-commerce lifecycle including product catalog, shopping cart, checkout, orders, payments, returns, and vendor payouts.

### Key Highlights

- **Multi-Vendor Architecture**: Support for multiple independent vendors with separate inventory and order management
- **SKU-Based Inventory**: Flexible product variants with individual stock tracking
- **Vendor Ledger System**: Commission tracking and payout management
- **Modern Frontend**: Server-side rendered Next.js app with SEO optimization
- **Docker-Ready**: Complete Docker Compose setup for local development and deployment

---

## ✨ Features

### For Customers
- 🛍️ Browse products from multiple vendors
- 🔍 Search and filter products by vendor, category
- 🛒 Shopping cart with local storage persistence
- 💳 Multi-step checkout process (Contact → Shipping → Payment)
- 📦 Order tracking and history
- 🔄 Return requests and refund processing
- 📱 Responsive design for all devices

### For Vendors
- 📊 Product catalog management
- 📈 Order fulfillment workflow
- 💰 Commission-based earning model
- 📒 Ledger entries for sales and payouts
- 🚚 Shipping management

### Platform Features
- 🔐 Session-based authentication
- 📄 OpenAPI/Swagger documentation
- 🎨 Modern, accessible UI with WCAG compliance
- 🚀 Optimized images with Next.js Image component
- 🔒 Security headers and CSP policies

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Python | 3.12 | Runtime |
| Django | 5.2.9 | Web framework |
| Django REST Framework | 3.16.1 | API development |
| PostgreSQL | 16 | Primary database |
| Redis | 7 | Caching & Celery broker |
| Celery | 5.6.0 | Background tasks |
| Gunicorn | - | WSGI server |
| WhiteNoise | 6.11.0 | Static file serving |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 22 | Runtime |
| Next.js | 14.2.13 | React framework |
| React | 18.3.1 | UI library |
| CSS Modules | - | Styling |

### DevOps
| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| Docker Compose | Local orchestration |

---

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Git

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd SKart

# Create environment file for backend
cp zlocal/env.example backend/.env

# Edit backend/.env with your settings
# At minimum, set:
# SECRET_KEY=your-secret-key-here
# DEBUG=True

# Start all services
docker-compose up -d

# Run database migrations
docker-compose exec backend python manage.py migrate

# Seed sample data (optional)
docker-compose exec backend python manage.py seed_data

# Create superuser for admin access
docker-compose exec backend python manage.py createsuperuser
```

### Access the Application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8000 |
| API Documentation | http://localhost:8000/api/docs/ |
| Django Admin | http://localhost:8000/admin/ |

### Manual Setup (Development)

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp ../zlocal/env.example .env
# Edit .env with your settings

# Run migrations
python manage.py migrate

# Seed data
python manage.py seed_data

# Start development server
python manage.py runserver
```

#### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 📁 Project Structure

```
SKart/
├── backend/                    # Django backend
│   ├── accounts/              # User authentication
│   ├── cart/                  # Shopping cart
│   ├── catalog/               # Products & categories
│   │   └── management/
│   │       └── commands/
│   │           └── seed_data.py  # Data seeding
│   ├── config/                # Django settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── core/                  # Shared utilities
│   │   ├── health/           # Health check endpoints
│   │   └── middleware/       # Custom middleware
│   ├── ledger/               # Vendor accounting
│   ├── orders/               # Order management
│   ├── payments/             # Payment processing
│   ├── returns/              # Return requests
│   ├── vendors/              # Vendor management
│   ├── Dockerfile
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/                  # Next.js frontend
│   ├── components/           # React components
│   │   ├── Footer.js
│   │   ├── Layout.js
│   │   ├── Navbar.js
│   │   ├── ProductCard.js
│   │   └── SEO.js
│   ├── context/              # React context
│   │   └── CartContext.js
│   ├── lib/                  # Utility functions
│   │   ├── api.js
│   │   └── productImages.js
│   ├── pages/                # Next.js pages
│   │   ├── _app.js
│   │   ├── _document.js
│   │   ├── index.js
│   │   ├── cart.js
│   │   ├── checkout.js
│   │   ├── login.js
│   │   ├── account/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── products/
│   │   └── vendors/
│   ├── public/
│   ├── styles/               # CSS Modules
│   ├── next.config.js
│   └── package.json
│
├── docker-compose.yml
├── README.md
└── zlocal/                   # Local development files
    └── env.example
```

---

## 🏗️ Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    Next.js Frontend                      │    │
│  │  • Server-Side Rendering (SSR)                          │    │
│  │  • React 18 with Hooks                                  │    │
│  │  • CSS Modules for styling                              │    │
│  │  • Cart state in localStorage                           │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST API
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API LAYER                                │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                Django REST Framework                     │    │
│  │  • RESTful API endpoints                                │    │
│  │  • Session authentication                               │    │
│  │  • OpenAPI schema (drf-spectacular)                     │    │
│  │  • CORS handling                                        │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │ Accounts │ │ Catalog  │ │  Orders  │ │ Payments │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│  │  Cart    │ │ Vendors  │ │  Ledger  │ │ Returns  │           │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                │
│  ┌─────────────────────┐    ┌─────────────────────┐            │
│  │    PostgreSQL 16    │    │      Redis 7        │            │
│  │  • Primary database │    │  • Session store    │            │
│  │  • Transactional    │    │  • Celery broker    │            │
│  └─────────────────────┘    └─────────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
```

### Order Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Browse    │────▶│  Add to     │────▶│  Checkout   │
│   Products  │     │   Cart      │     │  (3 steps)  │
└─────────────┘     └─────────────┘     └─────────────┘
                                               │
                                               ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Vendor    │◀────│   Order     │◀────│   Payment   │
│   Fulfills  │     │   Created   │     │  Processed  │
└─────────────┘     └─────────────┘     └─────────────┘
       │
       ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Shipped   │────▶│  Delivered  │────▶│   Return    │
│             │     │             │     │   Window    │
└─────────────┘     └─────────────┘     └─────────────┘
                                               │
                                               ▼
                                        ┌─────────────┐
                                        │   Payout    │
                                        │  Eligible   │
                                        └─────────────┘
```

---

## ⚙️ Backend

### Django Apps

| App | Purpose |
|-----|---------|
| `accounts` | User authentication and profile management |
| `vendors` | Vendor registration, status, and profile |
| `catalog` | Products, SKUs, and categories |
| `cart` | Shopping cart for users and guests |
| `orders` | Order creation and fulfillment |
| `payments` | Payment intent and processing |
| `ledger` | Vendor accounting and payouts |
| `returns` | Return request handling |
| `core` | Shared utilities, middleware, health checks |

### Models

#### Vendors App

```python
class Vendor(models.Model):
    name: CharField
    slug: SlugField (unique, auto-generated)
    status: CharField  # pending | active | suspended
    pickup_address: TextField
    support_email: EmailField
    support_phone: CharField
    created_at: DateTimeField
```

#### Catalog App

```python
class Category(models.Model):
    name: CharField
    slug: SlugField (unique)
    parent: ForeignKey(self)  # Hierarchical categories

class Product(models.Model):
    vendor: ForeignKey(Vendor)
    category: ForeignKey(Category)
    title: CharField
    slug: SlugField (unique)
    description: TextField
    is_active: BooleanField
    created_at: DateTimeField

class SKU(models.Model):
    product: ForeignKey(Product)
    code: CharField (unique)
    price_paise: BigIntegerField  # Price in paise (1/100 INR)
    stock_qty: PositiveIntegerField
    attributes: JSONField  # {size, color, etc.}
    is_active: BooleanField
```

#### Cart App

```python
class Cart(models.Model):
    user: ForeignKey(User, optional)
    session_id: CharField  # For guest carts
    created_at: DateTimeField
    updated_at: DateTimeField

class CartItem(models.Model):
    cart: ForeignKey(Cart)
    sku: ForeignKey(SKU)
    quantity: PositiveIntegerField
    added_at: DateTimeField
```

#### Orders App

```python
class ParentOrder(models.Model):
    customer: ForeignKey(User)
    status: CharField  # draft | pending_payment | paid | completed | cancelled
    currency: CharField  # Default: INR
    item_total_paise: BigIntegerField
    discount_total_paise: BigIntegerField
    shipping_total_paise: BigIntegerField
    payable_total_paise: BigIntegerField
    created_at: DateTimeField

class VendorOrder(models.Model):
    parent: ForeignKey(ParentOrder)
    vendor: ForeignKey(Vendor)
    status: CharField  # pending_payment | processing | shipped | delivered | return_window_open | payout_eligible
    item_total_paise: BigIntegerField
    shipping_share_paise: BigIntegerField
    commission_percent_paise: BigIntegerField
    commission_fixed_paise: BigIntegerField
    vendor_net_paise: BigIntegerField
    delivered_at: DateTimeField
    payout_eligible_at: DateTimeField

class OrderItem(models.Model):
    vendor_order: ForeignKey(VendorOrder)
    product: ForeignKey(Product)
    sku: ForeignKey(SKU)
    qty: PositiveIntegerField
    unit_price_paise: BigIntegerField
    subtotal_paise: BigIntegerField
    return_status: CharField  # none | requested | approved | received | refunded | rejected
    qty_returned: PositiveIntegerField
    refund_amount_paise: BigIntegerField
```

#### Payments App

```python
class PaymentIntent(models.Model):
    gateway: CharField  # razorpay
    parent_order: ForeignKey(ParentOrder)
    amount_paise: BigIntegerField
    currency: CharField  # Default: INR
    gateway_order_id: CharField
    gateway_payment_id: CharField
    status: CharField  # created | paid | failed | refunded
    raw_payload: JSONField
    created_at: DateTimeField
```

#### Ledger App

```python
class LedgerAccount(models.Model):
    vendor: OneToOneField(Vendor)
    created_at: DateTimeField

class LedgerEntry(models.Model):
    account: ForeignKey(LedgerAccount)
    amount_paise: BigIntegerField  # Positive = credit to vendor
    entry_type: CharField  # sale | commission | refund | payout
    reference: JSONField
    created_at: DateTimeField
```

#### Returns App

```python
class ReturnRequest(models.Model):
    order_item: ForeignKey(OrderItem)
    qty: PositiveIntegerField
    reason: TextField
    status: CharField  # requested | approved | rejected | received | refunded
    created_at: DateTimeField
```

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/accounts/me/` | GET | Current user info |
| `/api/vendors/` | GET | List all vendors |
| `/api/catalog/products/` | GET | List all products |
| `/api/catalog/products/<slug>/` | GET | Product details |
| `/api/cart/ping/` | GET | Cart health check |
| `/api/orders/` | GET | List orders |
| `/api/payments/` | - | Payment endpoints |
| `/api/ledger/` | - | Ledger endpoints |
| `/api/returns/` | - | Return endpoints |
| `/api/schema/` | GET | OpenAPI schema |
| `/api/docs/` | GET | Swagger UI |

---

## 🎨 Frontend

### Pages

| Route | File | Description |
|-------|------|-------------|
| `/` | `pages/index.js` | Homepage with featured products and vendors |
| `/products` | `pages/products/index.js` | Product listing with search and filters |
| `/products/[slug]` | `pages/products/[slug].js` | Product detail page |
| `/vendors` | `pages/vendors/index.js` | Vendor listing |
| `/vendors/[slug]` | `pages/vendors/[slug].js` | Vendor profile and products |
| `/cart` | `pages/cart.js` | Shopping cart |
| `/checkout` | `pages/checkout.js` | 3-step checkout process |
| `/checkout/success` | `pages/checkout/success.js` | Order confirmation |
| `/orders` | `pages/orders/index.js` | Order history |
| `/orders/[id]` | `pages/orders/[id].js` | Order details |
| `/account` | `pages/account/index.js` | User account |
| `/login` | `pages/login.js` | Login page |

### Components

| Component | Purpose |
|-----------|---------|
| `Layout.js` | Page wrapper with navbar, footer, SEO |
| `Navbar.js` | Navigation header with cart icon |
| `Footer.js` | Site footer |
| `ProductCard.js` | Product display card with add-to-cart |
| `SEO.js` | Meta tags and JSON-LD structured data |

### State Management

#### Cart Context (`CartContext.js`)

The shopping cart uses React Context with localStorage persistence:

```javascript
const CartContext = {
  cartItems: [],           // Array of {product, sku, quantity}
  addToCart(product, sku, quantity),
  removeFromCart(skuId),
  updateQuantity(skuId, quantity),
  clearCart(),
  getCartTotal(),
  isLoaded,                // Boolean for hydration state
}
```

### API Client (`lib/api.js`)

```javascript
// Base URL configuration
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

// Available methods
apiGet(path)      // GET request
apiPost(path, data)  // POST request
apiPut(path, data)   // PUT request
apiDelete(path)   // DELETE request

// Utility functions
formatPrice(paise)      // Converts paise to formatted INR (₹)
formatRelativeTime(date)  // Human-readable time ago
```

### Styling

The frontend uses **CSS Modules** for component-scoped styling:

```
styles/
├── globals.css           # Global styles and CSS variables
├── Home.module.css       # Homepage styles
├── Products.module.css   # Products page
├── ProductCard.module.css
├── ProductDetail.module.css
├── Cart.module.css
├── Checkout.module.css
├── CheckoutSuccess.module.css
├── Orders.module.css
├── OrderDetail.module.css
├── Vendors.module.css
├── VendorDetail.module.css
├── Login.module.css
├── Account.module.css
├── Layout.module.css
├── Navbar.module.css
└── Footer.module.css
```

### Security Headers

The Next.js config includes comprehensive security headers:

- `X-DNS-Prefetch-Control`
- `X-XSS-Protection`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`
- `Content-Security-Policy`

---

## 🗄️ Database Schema

### Entity Relationship Diagram

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│    Vendor    │       │   Category   │       │     User     │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ id           │       │ id           │       │ id           │
│ name         │       │ name         │       │ username     │
│ slug         │       │ slug         │       │ email        │
│ status       │       │ parent_id    │───┐   │ ...          │
│ ...          │       └──────────────┘   │   └──────────────┘
└──────────────┘              ▲           │          │
       │                      │           └──────────┤
       │                      │                      │
       ▼                      │                      ▼
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   Product    │───────│   Category   │       │    Cart      │
├──────────────┤       └──────────────┘       ├──────────────┤
│ id           │                              │ id           │
│ vendor_id    │──┐                           │ user_id      │
│ category_id  │  │                           │ session_id   │
│ title        │  │                           └──────────────┘
│ slug         │  │                                  │
│ ...          │  │                                  ▼
└──────────────┘  │                           ┌──────────────┐
       │          │                           │  CartItem    │
       ▼          │                           ├──────────────┤
┌──────────────┐  │                           │ cart_id      │
│     SKU      │  │                           │ sku_id       │───┐
├──────────────┤  │                           │ quantity     │   │
│ id           │  │                           └──────────────┘   │
│ product_id   │──┤                                              │
│ code         │  │     ┌──────────────┐                         │
│ price_paise  │  │     │ ParentOrder  │                         │
│ stock_qty    │  │     ├──────────────┤                         │
│ attributes   │  │     │ id           │                         │
└──────────────┘  │     │ customer_id  │─────────────────────────┤
       ▲          │     │ status       │                         │
       │          │     │ totals...    │                         │
       │          │     └──────────────┘                         │
       │          │            │                                 │
       │          │            ▼                                 │
       │          │     ┌──────────────┐                         │
       │          │     │ VendorOrder  │                         │
       │          │     ├──────────────┤                         │
       │          └────▶│ vendor_id    │                         │
       │                │ parent_id    │                         │
       │                │ status       │                         │
       │                │ totals...    │                         │
       │                └──────────────┘                         │
       │                       │                                 │
       │                       ▼                                 │
       │                ┌──────────────┐                         │
       │                │  OrderItem   │                         │
       │                ├──────────────┤                         │
       └────────────────│ sku_id       │◀────────────────────────┘
                        │ product_id   │
                        │ qty          │
                        │ price...     │
                        └──────────────┘
```

---

## ⚙️ Configuration

### Environment Variables

#### Backend (`backend/.env`)

```bash
# Django Settings
SECRET_KEY=your-very-secret-key-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database (PostgreSQL)
DB_ENGINE=django.db.backends.postgresql
DB_NAME=skart
DB_USER=skart
DB_PASSWORD=skart
DB_HOST=db
DB_PORT=5432

# Redis (optional, for Celery)
REDIS_URL=redis://redis:6379/0
```

#### Frontend

```bash
# Set in docker-compose.yml or .env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_SITE_URL=https://skart.com
```

### Django Settings Highlights

```python
# REST Framework
REST_FRAMEWORK = {
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticatedOrReadOnly",
    ],
}

# API Documentation
SPECTACULAR_SETTINGS = {
    "TITLE": "SKart API",
    "VERSION": "0.1.0",
}

# Timezone
TIME_ZONE = "Asia/Kolkata"
```

---

## 💻 Development

### Running Tests

```bash
# Backend tests
cd backend
python manage.py test

# Frontend linting
cd frontend
npm run lint
npm run lint:fix
```

### Database Management

```bash
# Create migrations
docker-compose exec backend python manage.py makemigrations

# Apply migrations
docker-compose exec backend python manage.py migrate

# Seed sample data
docker-compose exec backend python manage.py seed_data
```

### Useful Commands

```bash
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Shell access
docker-compose exec backend python manage.py shell
docker-compose exec frontend sh

# Rebuild containers
docker-compose up --build

# Stop all services
docker-compose down

# Remove all data (including database)
docker-compose down -v
```

---

## 🚀 Deployment

### Production Checklist

- [ ] Set `DEBUG=False` in Django settings
- [ ] Use strong `SECRET_KEY`
- [ ] Configure proper `ALLOWED_HOSTS`
- [ ] Set up PostgreSQL with proper credentials
- [ ] Configure Redis for production
- [ ] Set `CORS_ALLOW_ALL_ORIGINS=False` and specify allowed origins
- [ ] Enable HTTPS
- [ ] Run `python manage.py collectstatic`
- [ ] Set up proper logging
- [ ] Configure Celery workers for background tasks
- [ ] Set up database backups

### Docker Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Run with production config
docker-compose -f docker-compose.prod.yml up -d
```

---

## 📊 Sample Data

The `seed_data` management command creates:

### Vendors (4)
- Varanasi Silk House
- Rajasthan Handicrafts
- Chennai Silks
- Bengal Looms

### Categories (6)
- Sarees
- Kurtas
- Lehengas
- Jewelry
- Home Decor
- Handicrafts

### Products (25+)
Including various sarees (Banarasi, Kanchipuram, Jamdani, Baluchari), kurtas, jewelry, home decor items, and handicrafts with multiple SKUs and price variants.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- **Backend**: Follow PEP 8 guidelines
- **Frontend**: Use ESLint with Next.js config

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Django and Django REST Framework communities
- Next.js and React teams
- All the open-source libraries used in this project

---

<div align="center">

**Built with ❤️ for the Indian e-commerce ecosystem**

</div>
