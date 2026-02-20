# SKart Development Guide

This guide covers setting up and working with SKart in a development environment.

## Table of Contents

- [Local Setup](#local-setup)
- [Project Conventions](#project-conventions)
- [Backend Development](#backend-development)
- [Frontend Development](#frontend-development)
- [Testing](#testing)
- [Common Tasks](#common-tasks)
- [Debugging](#debugging)

---

## Local Setup

### Prerequisites

- Python 3.12+
- Node.js 22+
- Docker & Docker Compose (optional, but recommended)
- Git

### Quick Start with Docker

```bash
# Clone and navigate
git clone <repository-url>
cd SKart

# Start services
docker-compose up -d

# Apply migrations
docker-compose exec backend python manage.py migrate

# Seed sample data
docker-compose exec backend python manage.py seed_data

# Access at http://localhost:3000 (frontend) and http://localhost:8000 (backend)
```

### Manual Setup

#### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Linux/macOS)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp ../zlocal/env.example .env

# Run migrations
python manage.py migrate

# Seed data
python manage.py seed_data

# Start server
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

## Project Conventions

### Code Style

#### Python (Backend)

- Follow PEP 8 guidelines
- Use type hints where applicable
- Maximum line length: 100 characters
- Use `black` for formatting (optional)

```python
# Good
def get_product_by_slug(slug: str) -> Product | None:
    try:
        return Product.objects.get(slug=slug, is_active=True)
    except Product.DoesNotExist:
        return None

# Bad
def get_product_by_slug(slug):
    try:
        return Product.objects.get(slug=slug,is_active=True)
    except:
        return None
```

#### JavaScript (Frontend)

- Use ESLint with Next.js config
- Prefer functional components with hooks
- Use CSS Modules for styling

```javascript
// Good
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  return (
    <article className={styles.card}>
      <h3>{product.title}</h3>
    </article>
  );
}

// Bad
export default function ProductCard(props) {
  return (
    <div style={{ padding: '10px' }}>
      <h3>{props.product.title}</h3>
    </div>
  );
}
```

### Naming Conventions

| Item | Convention | Example |
|------|------------|---------|
| Python files | snake_case | `order_views.py` |
| Python classes | PascalCase | `OrderItem` |
| Python functions | snake_case | `get_cart_total()` |
| JavaScript files | PascalCase (components) | `ProductCard.js` |
| JavaScript components | PascalCase | `ProductCard` |
| CSS Modules | camelCase | `styles.productCard` |
| API endpoints | kebab-case | `/api/catalog/products/` |
| Database tables | snake_case | `order_items` |

### Git Workflow

```bash
# Feature branch naming
feature/add-payment-gateway
fix/cart-quantity-bug
refactor/order-models

# Commit message format
feat: add Razorpay payment integration
fix: correct cart total calculation
docs: update API documentation
refactor: simplify order creation logic
test: add cart context tests
```

---

## Backend Development

### Creating a New App

```bash
cd backend
python manage.py startapp new_app
```

Register in `settings.py`:

```python
INSTALLED_APPS = [
    # ...
    'new_app',
]
```

### Adding API Endpoints

1. **Create views** (`new_app/views.py`):

```python
from rest_framework.response import Response
from rest_framework.views import APIView

class NewFeatureView(APIView):
    def get(self, request):
        return Response({"message": "Hello from new feature!"})
```

2. **Create URLs** (`new_app/urls.py`):

```python
from django.urls import path
from .views import NewFeatureView

urlpatterns = [
    path('feature/', NewFeatureView.as_view(), name='new-feature'),
]
```

3. **Register in main URLs** (`config/urls.py`):

```python
urlpatterns = [
    # ...
    path('api/new-app/', include('new_app.urls')),
]
```

### Database Migrations

```bash
# Create migrations after model changes
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Show migration SQL (without applying)
python manage.py sqlmigrate app_name 0001

# Show migration status
python manage.py showmigrations
```

### Django Admin

Register models in `admin.py`:

```python
from django.contrib import admin
from .models import Product, SKU

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['title', 'vendor', 'category', 'is_active']
    list_filter = ['is_active', 'vendor', 'category']
    search_fields = ['title', 'slug', 'description']
    prepopulated_fields = {'slug': ('title',)}
```

### Management Commands

Create custom commands:

```python
# management/commands/my_command.py
from django.core.management.base import BaseCommand

class Command(BaseCommand):
    help = 'Description of your command'

    def add_arguments(self, parser):
        parser.add_argument('--option', type=str, help='An optional argument')

    def handle(self, *args, **options):
        self.stdout.write('Running command...')
        # Your logic here
        self.stdout.write(self.style.SUCCESS('Done!'))
```

Run with:

```bash
python manage.py my_command --option value
```

---

## Frontend Development

### Creating Components

Create in `components/` directory:

```javascript
// components/Button.js
import styles from '../styles/Button.module.css';

export default function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button 
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### Creating Pages

Create in `pages/` directory:

```javascript
// pages/about.js
import Layout from '../components/Layout';

export default function AboutPage() {
  return (
    <Layout title="About Us" description="Learn more about SKart marketplace.">
      <div className="container">
        <h1>About SKart</h1>
        <p>Your trusted marketplace...</p>
      </div>
    </Layout>
  );
}
```

### Adding API Calls

```javascript
// Using the API helpers
import { apiGet, apiPost } from '../lib/api';

// In a page with getServerSideProps
export async function getServerSideProps() {
  try {
    const products = await apiGet('/api/catalog/products/');
    return { props: { products } };
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return { props: { products: [] } };
  }
}

// In a component with useEffect
import { useState, useEffect } from 'react';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await apiGet('/api/catalog/products/');
        setProducts(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
```

### CSS Modules

Create matching CSS file:

```css
/* styles/Button.module.css */
.button {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s ease;
}

.primary {
  background: var(--color-primary);
  color: white;
}

.primary:hover {
  background: var(--color-primary-dark);
}

.secondary {
  background: transparent;
  border: 2px solid var(--color-primary);
  color: var(--color-primary);
}
```

### Using Cart Context

```javascript
import { useCart } from '../context/CartContext';

function AddToCartButton({ product, sku }) {
  const { addToCart, cartItems } = useCart();
  
  const isInCart = cartItems.some(item => item.sku.id === sku.id);
  
  return (
    <button 
      onClick={() => addToCart(product, sku, 1)}
      disabled={isInCart}
    >
      {isInCart ? 'In Cart' : 'Add to Cart'}
    </button>
  );
}
```

---

## Testing

### Backend Tests

```bash
# Run all tests
python manage.py test

# Run specific app tests
python manage.py test catalog

# Run with verbosity
python manage.py test -v 2

# Run specific test
python manage.py test catalog.tests.ProductTestCase.test_product_creation
```

Example test:

```python
# catalog/tests.py
from django.test import TestCase
from .models import Product, Category
from vendors.models import Vendor

class ProductTestCase(TestCase):
    def setUp(self):
        self.vendor = Vendor.objects.create(name="Test Vendor", status="active")
        self.category = Category.objects.create(name="Test Category", slug="test-category")
    
    def test_product_creation(self):
        product = Product.objects.create(
            vendor=self.vendor,
            category=self.category,
            title="Test Product",
            slug="test-product",
        )
        self.assertEqual(product.title, "Test Product")
        self.assertTrue(product.is_active)
```

### Frontend Tests

```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

---

## Common Tasks

### Resetting Database

```bash
# With Docker
docker-compose down -v
docker-compose up -d
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py seed_data

# Without Docker
rm backend/db.sqlite3
python manage.py migrate
python manage.py seed_data
```

### Creating Superuser

```bash
# With Docker
docker-compose exec backend python manage.py createsuperuser

# Without Docker
python manage.py createsuperuser
```

### Updating Dependencies

```bash
# Backend
pip install --upgrade package-name
pip freeze > requirements.txt

# Frontend
npm update package-name
```

### Clearing Cache

```bash
# Django cache (if using Redis)
docker-compose exec redis redis-cli FLUSHALL

# Next.js cache
cd frontend
rm -rf .next
npm run dev
```

---

## Debugging

### Backend Debugging

#### Django Shell

```bash
python manage.py shell

# In shell
from catalog.models import Product
products = Product.objects.all()
print(products)
```

#### Debugging API Requests

```python
# In views.py
import logging
logger = logging.getLogger(__name__)

class MyView(APIView):
    def get(self, request):
        logger.debug(f"Request data: {request.data}")
        logger.debug(f"User: {request.user}")
        # ...
```

#### SQL Query Logging

```python
# settings.py (development only)
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'loggers': {
        'django.db.backends': {
            'level': 'DEBUG',
            'handlers': ['console'],
        },
    },
}
```

### Frontend Debugging

#### Console Logging

```javascript
// In components
console.log('Cart items:', cartItems);
console.log('API response:', data);
```

#### React DevTools

Install React DevTools browser extension to inspect:
- Component hierarchy
- Props and state
- Context values

#### Network Debugging

Use browser DevTools Network tab to inspect:
- API requests and responses
- Request headers
- Response timing

### Common Issues

#### CORS Errors

Check `settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
]
# Or for development:
CORS_ALLOW_ALL_ORIGINS = True
```

#### 404 on API Calls

Check:
1. URL path includes trailing slash
2. Backend server is running
3. `NEXT_PUBLIC_API_BASE_URL` is correct

#### Cart Not Persisting

Check:
1. Browser localStorage is enabled
2. CartProvider wraps the app
3. `isLoaded` state before rendering

---

## IDE Setup

### VS Code Extensions

- Python
- Pylance
- Django
- ESLint
- Prettier
- CSS Modules

### Recommended Settings

```json
// .vscode/settings.json
{
  "python.formatting.provider": "black",
  "python.linting.enabled": true,
  "python.linting.pylintEnabled": true,
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "[python]": {
    "editor.tabSize": 4
  },
  "[javascript]": {
    "editor.tabSize": 2
  }
}
```

---

## Useful Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)

