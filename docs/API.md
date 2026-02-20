# SKart API Documentation

This document provides detailed information about the SKart REST API endpoints.

## Base URL

```
Development: http://localhost:8000
Production: https://api.skart.com
```

## Authentication

The API uses **Session-based Authentication**. Most read operations are public, while write operations require authentication.

### Authentication Flow

1. Login via Django admin or custom login endpoint
2. Session cookie is set automatically
3. Include session cookie in subsequent requests

### Permissions

- **Read Operations**: Public (IsAuthenticatedOrReadOnly)
- **Write Operations**: Requires authenticated user

---

## API Endpoints

### Accounts

#### Get Current User

```http
GET /api/accounts/me/
```

**Response (Authenticated)**
```json
{
  "authenticated": true,
  "username": "john_doe"
}
```

**Response (Guest)**
```json
{
  "authenticated": false,
  "username": null
}
```

---

### Vendors

#### List All Vendors

```http
GET /api/vendors/
```

**Response**
```json
[
  {
    "id": 1,
    "name": "Varanasi Silk House",
    "slug": "varanasi-silk-house",
    "status": "active",
    "support_email": "support@varanasihouse.com"
  },
  {
    "id": 2,
    "name": "Rajasthan Handicrafts",
    "slug": "rajasthan-handicrafts",
    "status": "active",
    "support_email": "info@rajasthancraft.com"
  }
]
```

**Vendor Status Values**
| Status | Description |
|--------|-------------|
| `pending` | Vendor registration under review |
| `active` | Vendor is active and can sell |
| `suspended` | Vendor account is suspended |

---

### Catalog

#### List All Products

```http
GET /api/catalog/products/
```

**Response**
```json
[
  {
    "id": 1,
    "title": "Royal Banarasi Silk Saree - Red Gold",
    "slug": "royal-banarasi-silk-saree-red-gold",
    "description": "Exquisite handwoven Banarasi silk saree...",
    "vendor_id": 1,
    "vendor_name": "Varanasi Silk House",
    "category_id": 1,
    "category_name": "Sarees",
    "skus": [
      {
        "id": 1,
        "code": "BNR-RG-001",
        "price_paise": 2499900,
        "stock_qty": 15,
        "attributes": {
          "color": "Red & Gold",
          "fabric": "Pure Silk"
        }
      }
    ],
    "created_at": "2026-01-03T10:30:00+05:30"
  }
]
```

#### Get Product Details

```http
GET /api/catalog/products/{slug}/
```

**Path Parameters**
| Parameter | Type | Description |
|-----------|------|-------------|
| `slug` | string | Product URL slug |

**Response**
```json
{
  "id": 1,
  "title": "Royal Banarasi Silk Saree - Red Gold",
  "slug": "royal-banarasi-silk-saree-red-gold",
  "description": "Exquisite handwoven Banarasi silk saree with intricate gold zari work. Perfect for weddings and special occasions.",
  "vendor_id": 1,
  "vendor_name": "Varanasi Silk House",
  "category_id": 1,
  "category_name": "Sarees",
  "skus": [
    {
      "id": 1,
      "code": "BNR-RG-001",
      "price_paise": 2499900,
      "stock_qty": 15,
      "attributes": {
        "color": "Red & Gold",
        "fabric": "Pure Silk"
      }
    }
  ],
  "created_at": "2026-01-03T10:30:00+05:30"
}
```

**Error Response (404)**
```json
{
  "error": "Product not found"
}
```

---

### Cart

#### Cart Health Check

```http
GET /api/cart/ping/
```

**Response**
```json
{
  "status": "cart-ready"
}
```

> **Note**: The shopping cart is primarily managed on the frontend using localStorage. Backend cart endpoints can be extended for persistent cart storage.

---

### Orders

#### List Orders

```http
GET /api/orders/
```

**Response**
```json
[
  {
    "id": 1,
    "status": "paid",
    "payable_total_paise": 2549800,
    "created_at": "2026-01-03T14:20:00+05:30"
  },
  {
    "id": 2,
    "status": "pending_payment",
    "payable_total_paise": 1899900,
    "created_at": "2026-01-03T12:15:00+05:30"
  }
]
```

**Order Status Values**
| Status | Description |
|--------|-------------|
| `draft` | Order is being created |
| `pending_payment` | Awaiting payment |
| `paid` | Payment received |
| `completed` | Order fulfilled |
| `cancelled` | Order cancelled |

---

## Data Models

### Price Representation

All monetary values are stored and transmitted in **paise** (1/100 of INR):

```
₹24,999.00 = 2499900 paise
₹499.00 = 49900 paise
```

**Converting to Display Format (JavaScript)**
```javascript
function formatPrice(paise) {
  const rupees = paise / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(rupees);
}

// formatPrice(2499900) → "₹24,999"
```

### SKU Attributes

SKU attributes are stored as flexible JSON objects:

```json
{
  "color": "Red & Gold",
  "fabric": "Pure Silk",
  "size": "M",
  "weight": "500g"
}
```

Common attribute keys:
- `color` - Product color
- `size` - Size (S, M, L, XL, etc.)
- `fabric` - Material/fabric type
- `height` - Dimensions
- `pieces` - Number of items in set
- `material` - Material composition

---

## Error Handling

### Standard Error Format

```json
{
  "error": "Error message description"
}
```

### HTTP Status Codes

| Code | Description |
|------|-------------|
| `200` | Success |
| `201` | Created |
| `400` | Bad Request |
| `401` | Unauthorized |
| `403` | Forbidden |
| `404` | Not Found |
| `500` | Internal Server Error |

---

## API Documentation (OpenAPI)

Interactive API documentation is available at:

- **OpenAPI Schema**: `/api/schema/`
- **Swagger UI**: `/api/docs/`

The Swagger UI provides an interactive interface to explore and test all API endpoints.

---

## Rate Limiting

Currently, no rate limiting is implemented. For production deployments, consider implementing rate limiting using:

- Django REST Framework throttling
- nginx rate limiting
- API Gateway solutions

---

## CORS Configuration

The API allows Cross-Origin requests. For production, configure specific allowed origins:

```python
# settings.py
CORS_ALLOWED_ORIGINS = [
    "https://skart.com",
    "https://www.skart.com",
]
```

---

## Pagination

For endpoints returning lists, consider implementing pagination:

```http
GET /api/catalog/products/?page=1&page_size=20
```

---

## Filtering & Search

Product listing supports filtering (to be extended):

```http
GET /api/catalog/products/?vendor_id=1
GET /api/catalog/products/?category=sarees
GET /api/catalog/products/?search=banarasi
```

---

## Webhooks (Future)

For payment gateway integrations, webhook endpoints will be available:

```http
POST /api/payments/webhooks/razorpay/
```

---

## SDK Usage

### JavaScript/TypeScript

```javascript
// lib/api.js is provided in the frontend
import { apiGet, apiPost, formatPrice } from '../lib/api';

// Fetch products
const products = await apiGet('/api/catalog/products/');

// Fetch single product
const product = await apiGet('/api/catalog/products/royal-banarasi-silk-saree-red-gold/');

// Display price
const displayPrice = formatPrice(product.skus[0].price_paise);
```

### Python

```python
import requests

API_BASE = "http://localhost:8000"

# Fetch products
response = requests.get(f"{API_BASE}/api/catalog/products/")
products = response.json()

# Fetch vendors
response = requests.get(f"{API_BASE}/api/vendors/")
vendors = response.json()
```

### cURL

```bash
# List products
curl -X GET http://localhost:8000/api/catalog/products/

# Get product details
curl -X GET http://localhost:8000/api/catalog/products/royal-banarasi-silk-saree-red-gold/

# List vendors
curl -X GET http://localhost:8000/api/vendors/
```

---

## Changelog

### v0.1.0 (Current)
- Initial API release
- Catalog endpoints (products, categories)
- Vendor listing
- Basic order listing
- Session authentication

