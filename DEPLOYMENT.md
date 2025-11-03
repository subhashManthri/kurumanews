# Deployment Guide - Telugu News Website

## Prerequisites

- Node.js 18+ and npm
- MongoDB 5.0+
- Domain name (optional)
- SSL certificate (for production)

## Environment Setup

### 1. Server Environment Variables

Create `server/.env` with the following:

```bash
# Database
MONGODB_URI=mongodb://localhost:27017/telugu-news

# JWT Secret (generate a secure random string)
JWT_SECRET=your-super-secure-jwt-secret-key-here

# Server Configuration
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-domain.com

# Social Media OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

TWITTER_API_KEY=your-twitter-api-key
TWITTER_API_SECRET=your-twitter-api-secret

INSTAGRAM_CLIENT_ID=your-instagram-client-id
INSTAGRAM_CLIENT_SECRET=your-instagram-client-secret

# Email Service (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-email-password

# Default Admin User
ADMIN_EMAIL=admin@your-domain.com
ADMIN_PASSWORD=secure-admin-password
```

### 2. Client Environment Variables

Create `client/.env` with:

```bash
REACT_APP_API_URL=https://your-domain.com/api
REACT_APP_BASE_URL=https://your-domain.com
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id
REACT_APP_FACEBOOK_APP_ID=your-facebook-app-id
```

## Social Media App Setup

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback` (development)
   - `https://your-domain.com/api/auth/google/callback` (production)

### Facebook App Setup
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Configure OAuth redirect URIs:
   - `http://localhost:5000/api/auth/facebook/callback` (development)
   - `https://your-domain.com/api/auth/facebook/callback` (production)

### Twitter App Setup
1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create a new app
3. Generate API keys and tokens
4. Set callback URL: `https://your-domain.com/api/auth/twitter/callback`

### Instagram Basic Display Setup
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create app and add Instagram Basic Display
3. Configure redirect URIs and permissions

## Deployment Options

### Option 1: Traditional Server Deployment

#### 1. Prepare the Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Install PM2 for process management
sudo npm install -g pm2
```

#### 2. Deploy Application
```bash
# Clone repository
git clone <your-repo-url>
cd telugu-news-website

# Install dependencies
chmod +x install.sh
./install.sh

# Build client
cd client
npm run build
cd ..

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

#### 3. Configure Nginx (Reverse Proxy)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;

    # Serve React app
    location / {
        root /var/www/telugu-news/client/build;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Serve uploaded files
    location /uploads {
        alias /var/www/telugu-news/server/uploads;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

### Option 2: Docker Deployment

#### 1. Docker Compose Setup
```yaml
# docker-compose.yml
version: '3.8'

services:
  mongodb:
    image: mongo:5.0
    container_name: telugu-news-mongo
    restart: unless-stopped
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: root
      MONGO_INITDB_ROOT_PASSWORD: your-mongo-password

  backend:
    build: ./server
    container_name: telugu-news-backend
    restart: unless-stopped
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
    env_file:
      - ./server/.env
    volumes:
      - ./server/uploads:/app/uploads

  frontend:
    build: ./client
    container_name: telugu-news-frontend
    restart: unless-stopped
    ports:
      - "3000:80"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

#### 2. Docker Commands
```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Option 3: Cloud Platform Deployment

#### Heroku Deployment
1. Create Heroku account
2. Install Heroku CLI
3. Create new app
4. Add MongoDB Atlas add-on
5. Configure environment variables
6. Deploy using Git

#### DigitalOcean App Platform
1. Connect GitHub repository
2. Configure build settings
3. Add MongoDB database
4. Set environment variables
5. Deploy automatically

## Post-Deployment Tasks

### 1. Create Admin User
```bash
# SSH into server
node server/scripts/create-admin.js
```

### 2. Set up SSL Certificate
```bash
# Using Certbot for Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

### 3. Configure Firewall
```bash
# UFW (Ubuntu)
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### 4. Set up Backup
```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --out /backup/mongodb_$DATE
tar -czf /backup/mongodb_$DATE.tar.gz /backup/mongodb_$DATE
rm -rf /backup/mongodb_$DATE

# Add to crontab for daily backups
0 2 * * * /path/to/backup-script.sh
```

## Monitoring and Maintenance

### 1. Log Monitoring
```bash
# PM2 logs
pm2 logs

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log
```

### 2. Health Checks
- Set up monitoring for `/api/health` endpoint
- Monitor disk space for uploads
- Check database performance
- Monitor SSL certificate expiration

### 3. Security Updates
```bash
# Regular system updates
sudo apt update && sudo apt upgrade -y

# Update Node.js packages
npm audit fix
```

## Performance Optimization

### 1. Database Indexing
```javascript
// MongoDB indexes for better performance
db.news.createIndex({ status: 1, publishedAt: -1 })
db.news.createIndex({ category: 1, publishedAt: -1 })
db.news.createIndex({ "seo.slug": 1 })
db.news.createIndex({ title: "text", content: "text" })
```

### 2. CDN Setup
- Configure CloudFlare or similar CDN
- Serve static assets through CDN
- Enable image optimization

### 3. Caching
- Implement Redis for session caching
- Add response caching for frequent queries
- Enable browser caching for static assets

## Troubleshooting

### Common Issues
1. **Port already in use**: Change port or kill existing process
2. **MongoDB connection failed**: Check MongoDB service status
3. **SSL certificate issues**: Verify certificate paths and permissions
4. **File upload errors**: Check disk space and permissions
5. **Social login not working**: Verify OAuth app configurations

### Logs Location
- Application logs: PM2 logs or Docker logs
- Nginx logs: `/var/log/nginx/`
- MongoDB logs: `/var/log/mongodb/`
- System logs: `/var/log/syslog`