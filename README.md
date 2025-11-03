# 🗞️ Kuruma News Website - Complete Setup Guide

## 📋 Overview

This is Kuruma News - a comprehensive Telugu news publishing website with the following features:

### ✨ Key Features
- **📱 Mobile-First Design**: Optimized for mobile, tablet, and desktop
- **🌐 Telugu Language Support**: Full Unicode Telugu text support with English fallback
- **👨‍💼 Admin Panel**: Complete content management system
- **📸 Media Management**: Upload videos, photos, and newspaper clippings
- **📊 Analytics**: Visitor tracking and engagement metrics
- **🔗 Social Integration**: Share on WhatsApp, Facebook, Twitter, Instagram
- **💬 Comment System**: Social login with moderation capabilities
- **📝 User Submissions**: Allow visitors to submit news with media
- **🔒 Security**: JWT authentication, role-based access control

### 🛠️ Technology Stack
- **Frontend**: React 18, TypeScript, Material-UI, React Query
- **Backend**: Node.js, Express.js, MongoDB, Passport.js
- **Authentication**: Google, Facebook, Twitter, Instagram OAuth
- **File Storage**: Local storage with image optimization
- **Deployment**: Docker, PM2, Nginx

## 🚀 Quick Start

### Prerequisites
```bash
# Required software
- Node.js 18+ and npm
- MongoDB 5.0+
- Git

# Optional (for production)
- Docker & Docker Compose
- Nginx
- SSL certificates
```

### 1. Clone and Install
```bash
# Clone the repository
git clone <repository-url>
cd kurumanews

# Make installation script executable
chmod +x install.sh

# Run installation
./install.sh
```

### 2. Environment Configuration

#### Server Configuration (`server/.env`)
```bash
# Database
MONGODB_URI=mongodb://localhost:27017/telugu-news

# JWT Secret (generate a secure key)
JWT_SECRET=your-super-secure-jwt-secret-key

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Google OAuth (required for login)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Facebook OAuth
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret

# Twitter OAuth
TWITTER_API_KEY=your-twitter-api-key
TWITTER_API_SECRET=your-twitter-api-secret

# Instagram Basic Display
INSTAGRAM_CLIENT_ID=your-instagram-client-id
INSTAGRAM_CLIENT_SECRET=your-instagram-client-secret

# Default Admin User
ADMIN_EMAIL=admin@kurumanews.com
ADMIN_PASSWORD=secure-admin-password
```

#### Client Configuration (`client/.env`)
```bash
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_BASE_URL=http://localhost:3000
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id
REACT_APP_FACEBOOK_APP_ID=your-facebook-app-id
```

### 3. Social Media App Setup

#### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project → Enable Google+ API
3. Create OAuth 2.0 credentials
4. Add redirect URI: `http://localhost:5000/api/auth/google/callback`

#### Facebook Login Setup  
1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create app → Add Facebook Login
3. Set OAuth redirect URI: `http://localhost:5000/api/auth/facebook/callback`

#### Twitter App Setup
1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create app → Generate API keys
3. Set callback URL: `http://localhost:5000/api/auth/twitter/callback`

### 4. Start Development
```bash
# Start both client and server
npm run dev

# Or start individually
npm run client:dev    # Frontend only
npm run server:dev    # Backend only
```

Your application will be available at:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Admin Panel**: http://localhost:3000/admin

## 📁 Project Structure

```
kurumanews/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   └── package.json
├── server/                 # Node.js backend
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers  
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── uploads/           # File storage
│   └── package.json
├── docker-compose.yml     # Docker setup
├── ecosystem.config.js    # PM2 configuration
├── DEPLOYMENT.md          # Detailed deployment guide
└── README.md
```

## 🔧 Development Workflow

### Adding News Content
1. Access admin panel at `/admin`
2. Login with admin credentials
3. Navigate to "News Management"
4. Create new articles with media
5. Publish or schedule content

### Managing User Submissions
1. Users submit news via `/submit` page
2. Submissions appear in admin panel under "Pending Review"
3. Admins can approve, edit, or reject submissions
4. Approved content gets published automatically

### Content Categories
- Breaking News (బ్రేకింగ్ న్యూస్)
- Politics (రాజకీయాలు)
- Sports (క్రీడలు)
- Entertainment (వినోదం)
- Business (వ్యాపారం)
- Technology (సాంకేతికత)
- Health (ఆరోగ్యం)
- Education (విద్య)
- Local News (స్థానిక వార్తలు)

## 📱 Mobile Features

### Responsive Design
- Optimized layouts for mobile, tablet, desktop
- Touch-friendly navigation and interactions
- Progressive Web App (PWA) support

### Social Sharing
- Native mobile sharing for WhatsApp, Facebook, Twitter
- Instagram story sharing
- Copy link functionality

### Performance Optimization
- Image lazy loading and compression
- Infinite scroll for news feeds
- Offline caching for visited articles

## 🔒 Security Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (User/Admin)
- Social login integration
- Session management

### Data Protection
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- Rate limiting
- Helmet.js security headers

### File Upload Security
- File type validation
- Size limitations
- Malware scanning capabilities
- Secure file serving

## 📊 Analytics & Monitoring

### Built-in Analytics
- Page view tracking
- User engagement metrics
- Popular content analysis
- Social sharing statistics
- Comment activity monitoring

### Performance Monitoring
- API response times
- Database query performance
- Error tracking and logging
- Health check endpoints

## 🚀 Production Deployment

### Option 1: Docker Deployment
```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Option 2: Traditional Server
```bash
# Build frontend
cd client && npm run build

# Start with PM2
pm2 start ecosystem.config.js
```

### Option 3: Cloud Platforms
- **Heroku**: Direct Git deployment
- **DigitalOcean**: App Platform deployment
- **AWS**: EC2 + RDS deployment
- **Google Cloud**: Compute Engine + Cloud SQL

## 🛠️ Customization

### Theme Customization
Edit `client/src/theme.ts` to modify:
- Color scheme
- Typography (Telugu fonts)
- Spacing and layout
- Component styles

### Adding New Languages
1. Add translations to `client/src/contexts/LanguageContext.tsx`
2. Update language selector component
3. Add font support in `client/public/index.html`

### Custom Features
- Extend API routes in `server/routes/`
- Add new React components in `client/src/components/`
- Modify database models in `server/models/`

## 📖 API Documentation

### News Endpoints
- `GET /api/news` - Get published news
- `GET /api/news/:slug` - Get single article
- `POST /api/news` - Create news (admin)
- `PUT /api/news/:id` - Update news (admin)
- `POST /api/news/submit` - Submit news (public)

### Authentication Endpoints
- `POST /api/auth/login` - Admin login
- `GET /api/auth/google` - Google OAuth
- `GET /api/auth/facebook` - Facebook OAuth
- `GET /api/auth/twitter` - Twitter OAuth

### Media Endpoints
- `POST /api/media/upload` - Upload single file
- `POST /api/media/upload-multiple` - Upload multiple files
- `DELETE /api/media/:filename` - Delete file

## 🔧 Troubleshooting

### Common Issues

**Port already in use**
```bash
# Kill process using port
sudo lsof -ti:5000 | xargs kill -9
```

**MongoDB connection failed**
```bash
# Start MongoDB service
sudo systemctl start mongod
```

**Build errors**
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Social login not working**
- Verify OAuth app credentials
- Check redirect URIs match exactly
- Ensure apps are in production mode

### Log Files
- Application: `./logs/`
- PM2: `pm2 logs`
- MongoDB: `/var/log/mongodb/mongod.log`
- Nginx: `/var/log/nginx/`

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check documentation in `/docs` folder
- Review deployment guide in `DEPLOYMENT.md`

## 🎯 Roadmap

### Upcoming Features
- [ ] Push notifications
- [ ] Advanced search with filters
- [ ] Multi-language support (Hindi, English)
- [ ] Video streaming optimization
- [ ] Advanced analytics dashboard
- [ ] Content scheduling
- [ ] Email newsletter system
- [ ] Mobile app (React Native)

---

**Kuruma News - Created with ❤️ for the Telugu community**