# SKart Deployment Guide

This guide covers deploying SKart to production environments.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Preparation](#environment-preparation)
- [Docker Deployment](#docker-deployment)
- [Manual Deployment](#manual-deployment)
- [Reverse Proxy Setup](#reverse-proxy-setup)
- [SSL/TLS Configuration](#ssltls-configuration)
- [Database Management](#database-management)
- [Monitoring & Logging](#monitoring--logging)
- [Scaling](#scaling)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

### System Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| CPU | 2 cores | 4 cores |
| RAM | 4 GB | 8 GB |
| Storage | 20 GB | 50 GB SSD |
| OS | Ubuntu 20.04+ | Ubuntu 22.04 LTS |

### Required Software

- Docker 24.0+
- Docker Compose 2.0+
- Git
- Domain name with DNS configured
- SSL certificate (Let's Encrypt recommended)

---

## Environment Preparation

### 1. Create Production Environment File

```bash
# backend/.env.production
SECRET_KEY=your-very-long-random-secret-key-at-least-50-chars
DEBUG=False
ALLOWED_HOSTS=skart.com,www.skart.com,api.skart.com

# Database
DB_ENGINE=django.db.backends.postgresql
DB_NAME=skart_production
DB_USER=skart_user
DB_PASSWORD=your-strong-database-password
DB_HOST=db
DB_PORT=5432

# Redis
REDIS_URL=redis://redis:6379/0

# Email (optional)
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_HOST_USER=noreply@skart.com
EMAIL_HOST_PASSWORD=your-email-password
EMAIL_USE_TLS=True

# Payment Gateway (when implemented)
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret
```

### 2. Generate Secret Key

```python
# Run in Python shell
from django.core.management.utils import get_random_secret_key
print(get_random_secret_key())
```

Or using command line:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

---

## Docker Deployment

### Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: "3.9"

services:
  db:
    image: postgres:16
    restart: always
    environment:
      POSTGRES_DB: ${DB_NAME:-skart_production}
      POSTGRES_USER: ${DB_USER:-skart_user}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - backend
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER:-skart_user}"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: always
    volumes:
      - redis_data:/data
    networks:
      - backend
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    restart: always
    env_file:
      - ./backend/.env.production
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy
    volumes:
      - static_files:/app/staticfiles
      - media_files:/app/media
    networks:
      - backend
      - frontend
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8000/api/health/"]
      interval: 30s
      timeout: 10s
      retries: 3

  celery:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    command: celery -A config worker -l info
    restart: always
    env_file:
      - ./backend/.env.production
    depends_on:
      - backend
      - redis
    networks:
      - backend

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
      args:
        NEXT_PUBLIC_API_BASE_URL: https://api.skart.com
        NEXT_PUBLIC_SITE_URL: https://skart.com
    restart: always
    networks:
      - frontend
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/"]
      interval: 30s
      timeout: 10s
      retries: 3

  nginx:
    image: nginx:alpine
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
      - ./nginx/ssl:/etc/nginx/ssl:ro
      - static_files:/var/www/static:ro
      - media_files:/var/www/media:ro
    depends_on:
      - backend
      - frontend
    networks:
      - frontend

volumes:
  postgres_data:
  redis_data:
  static_files:
  media_files:

networks:
  backend:
  frontend:
```

### Production Dockerfile (Backend)

Create `backend/Dockerfile.prod`:

```dockerfile
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt gunicorn

# Copy application code
COPY . .

# Collect static files
RUN python manage.py collectstatic --noinput

# Create non-root user
RUN addgroup --gid 1000 appgroup && \
    adduser --uid 1000 --gid 1000 --disabled-password --gecos "" appuser && \
    chown -R appuser:appgroup /app

USER appuser

EXPOSE 8000

CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000", "--workers", "4", "--threads", "2"]
```

### Production Dockerfile (Frontend)

Create `frontend/Dockerfile.prod`:

```dockerfile
# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

ARG NEXT_PUBLIC_API_BASE_URL
ARG NEXT_PUBLIC_SITE_URL

ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Production stage
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

Update `next.config.js` for standalone output:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // ... rest of config
};
```

### Deployment Commands

```bash
# Clone repository
git clone <repository-url> /opt/skart
cd /opt/skart

# Create environment files
cp backend/.env.example backend/.env.production
# Edit with production values

# Build and start services
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d

# Run migrations
docker-compose -f docker-compose.prod.yml exec backend python manage.py migrate

# Create superuser
docker-compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser

# Seed initial data (optional)
docker-compose -f docker-compose.prod.yml exec backend python manage.py seed_data
```

---

## Reverse Proxy Setup

### Nginx Configuration

Create `nginx/nginx.conf`:

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # Logging
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log warn;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml application/javascript application/json;

    # Rate limiting
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=1r/s;

    # Upstream servers
    upstream backend {
        server backend:8000;
    }

    upstream frontend {
        server frontend:3000;
    }

    # Redirect HTTP to HTTPS
    server {
        listen 80;
        server_name skart.com www.skart.com api.skart.com;
        return 301 https://$server_name$request_uri;
    }

    # Frontend (skart.com)
    server {
        listen 443 ssl http2;
        server_name skart.com www.skart.com;

        ssl_certificate /etc/nginx/ssl/fullchain.pem;
        ssl_certificate_key /etc/nginx/ssl/privkey.pem;
        ssl_session_timeout 1d;
        ssl_session_cache shared:SSL:50m;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
        ssl_prefer_server_ciphers off;

        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

        location / {
            proxy_pass http://frontend;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
        }
    }

    # API (api.skart.com)
    server {
        listen 443 ssl http2;
        server_name api.skart.com;

        ssl_certificate /etc/nginx/ssl/fullchain.pem;
        ssl_certificate_key /etc/nginx/ssl/privkey.pem;
        ssl_session_timeout 1d;
        ssl_session_cache shared:SSL:50m;
        ssl_protocols TLSv1.2 TLSv1.3;

        client_max_body_size 10M;

        # Static files
        location /static/ {
            alias /var/www/static/;
            expires 30d;
            add_header Cache-Control "public, immutable";
        }

        # Media files
        location /media/ {
            alias /var/www/media/;
            expires 7d;
        }

        # API endpoints
        location /api/ {
            limit_req zone=api burst=20 nodelay;
            
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Admin panel
        location /admin/ {
            limit_req zone=login burst=5 nodelay;
            
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

---

## SSL/TLS Configuration

### Using Let's Encrypt with Certbot

```bash
# Install certbot
apt-get update
apt-get install certbot python3-certbot-nginx

# Obtain certificate
certbot certonly --standalone -d skart.com -d www.skart.com -d api.skart.com

# Certificates will be saved to:
# /etc/letsencrypt/live/skart.com/fullchain.pem
# /etc/letsencrypt/live/skart.com/privkey.pem

# Copy to nginx ssl directory
mkdir -p /opt/skart/nginx/ssl
cp /etc/letsencrypt/live/skart.com/fullchain.pem /opt/skart/nginx/ssl/
cp /etc/letsencrypt/live/skart.com/privkey.pem /opt/skart/nginx/ssl/

# Auto-renewal (cron job)
echo "0 3 * * * certbot renew --quiet && docker-compose -f /opt/skart/docker-compose.prod.yml restart nginx" | crontab -
```

---

## Database Management

### Backups

```bash
# Create backup script
cat > /opt/skart/scripts/backup.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/opt/skart/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

# Database backup
docker-compose -f /opt/skart/docker-compose.prod.yml exec -T db \
    pg_dump -U skart_user skart_production | gzip > "$BACKUP_DIR/db_$DATE.sql.gz"

# Keep only last 7 days
find $BACKUP_DIR -name "db_*.sql.gz" -mtime +7 -delete

echo "Backup completed: $BACKUP_DIR/db_$DATE.sql.gz"
EOF

chmod +x /opt/skart/scripts/backup.sh

# Add to cron (daily at 2 AM)
echo "0 2 * * * /opt/skart/scripts/backup.sh" >> /etc/crontab
```

### Restore

```bash
# Restore from backup
gunzip -c /opt/skart/backups/db_20260103_020000.sql.gz | \
    docker-compose -f /opt/skart/docker-compose.prod.yml exec -T db \
    psql -U skart_user skart_production
```

---

## Monitoring & Logging

### View Logs

```bash
# All services
docker-compose -f docker-compose.prod.yml logs -f

# Specific service
docker-compose -f docker-compose.prod.yml logs -f backend
docker-compose -f docker-compose.prod.yml logs -f frontend
docker-compose -f docker-compose.prod.yml logs -f nginx

# Application logs
docker-compose -f docker-compose.prod.yml exec backend tail -f /app/logs/skart.log
```

### Health Checks

```bash
# Check all services
docker-compose -f docker-compose.prod.yml ps

# Check specific health
curl -f https://api.skart.com/api/health/
curl -f https://skart.com/
```

### Prometheus Metrics (Optional)

Add to backend for metrics endpoint:

```python
# settings.py
INSTALLED_APPS += ['django_prometheus']

MIDDLEWARE = [
    'django_prometheus.middleware.PrometheusBeforeMiddleware',
    # ... other middleware ...
    'django_prometheus.middleware.PrometheusAfterMiddleware',
]
```

---

## Scaling

### Horizontal Scaling

```yaml
# docker-compose.prod.yml
services:
  backend:
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '1'
          memory: 1G

  celery:
    deploy:
      replicas: 2
```

### Load Balancing

Update nginx upstream configuration:

```nginx
upstream backend {
    least_conn;
    server backend_1:8000;
    server backend_2:8000;
    server backend_3:8000;
}
```

---

## Troubleshooting

### Common Issues

#### 1. Database Connection Failed

```bash
# Check if database is running
docker-compose -f docker-compose.prod.yml ps db

# Check database logs
docker-compose -f docker-compose.prod.yml logs db

# Verify connection
docker-compose -f docker-compose.prod.yml exec backend python -c "import django; django.setup(); from django.db import connection; connection.ensure_connection(); print('Connected!')"
```

#### 2. Static Files Not Loading

```bash
# Collect static files
docker-compose -f docker-compose.prod.yml exec backend python manage.py collectstatic --noinput

# Check nginx static volume
docker-compose -f docker-compose.prod.yml exec nginx ls -la /var/www/static/
```

#### 3. 502 Bad Gateway

```bash
# Check if backend is healthy
docker-compose -f docker-compose.prod.yml exec backend curl localhost:8000/api/health/

# Check nginx configuration
docker-compose -f docker-compose.prod.yml exec nginx nginx -t
```

#### 4. Memory Issues

```bash
# Check container resources
docker stats

# Increase memory limits in docker-compose
deploy:
  resources:
    limits:
      memory: 2G
```

### Maintenance Mode

```bash
# Create maintenance page
cat > /opt/skart/nginx/maintenance.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>SKart - Maintenance</title>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
        h1 { color: #ff6b35; }
    </style>
</head>
<body>
    <h1>🛠️ We'll be back soon!</h1>
    <p>SKart is currently undergoing scheduled maintenance.</p>
</body>
</html>
EOF

# Enable maintenance mode in nginx
# Add this location block before other locations
location / {
    if (-f /opt/skart/nginx/maintenance.on) {
        return 503;
    }
    # ... normal proxy_pass
}

error_page 503 /maintenance.html;
location = /maintenance.html {
    root /opt/skart/nginx;
    internal;
}

# To enable: touch /opt/skart/nginx/maintenance.on
# To disable: rm /opt/skart/nginx/maintenance.on
```

---

## Updates & Rollbacks

### Update Procedure

```bash
cd /opt/skart

# Pull latest code
git pull origin main

# Backup database
./scripts/backup.sh

# Build new images
docker-compose -f docker-compose.prod.yml build

# Apply migrations (if any)
docker-compose -f docker-compose.prod.yml exec backend python manage.py migrate

# Restart services with zero-downtime
docker-compose -f docker-compose.prod.yml up -d --no-deps backend
docker-compose -f docker-compose.prod.yml up -d --no-deps frontend
```

### Rollback

```bash
# Rollback to previous version
git checkout <previous-commit-hash>

# Rebuild and restart
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d

# Restore database if needed
gunzip -c /opt/skart/backups/db_<timestamp>.sql.gz | \
    docker-compose -f docker-compose.prod.yml exec -T db \
    psql -U skart_user skart_production
```

---

## Security Checklist

- [ ] `DEBUG=False` in production
- [ ] Strong `SECRET_KEY` (50+ characters)
- [ ] Database passwords are strong and unique
- [ ] SSL/TLS enabled with valid certificates
- [ ] CORS configured with specific allowed origins
- [ ] Rate limiting enabled on nginx
- [ ] Firewall configured (only 80, 443 open)
- [ ] Regular security updates applied
- [ ] Database backups automated
- [ ] Logs monitored for suspicious activity
- [ ] Admin panel access restricted by IP (optional)

