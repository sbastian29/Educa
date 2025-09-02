# Installation and Deployment Instructions

This guide provides step-by-step instructions for setting up, running, and deploying the Educational Agent Frontend.

## 📋 Prerequisites

Before starting, ensure you have the following installed on your system:

### Required Software
- **Node.js** (version 18.0 or higher)
- **Bun** (version 1.0 or higher) - Package manager
- **Git** - Version control

### Optional Software
- **VS Code** - Recommended IDE with extensions:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - TypeScript Importer

## 🚀 Installation

### Step 1: Clone or Extract the Project

If you received a .zip file:
```bash
# Extract the zip file to your desired location
unzip educational-agent-frontend.zip
cd educational-agent-frontend
```

If cloning from a repository:
```bash
git clone <repository-url>
cd educational-agent-frontend
```

### Step 2: Install Dependencies

```bash
# Install all project dependencies
bun install
```

### Step 3: Environment Configuration

Create a `.env` file in the project root:

```bash
# Copy the example environment file
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
# Django Backend Configuration
VITE_API_BASE_URL=http://localhost:8000/api

# Development Configuration
VITE_APP_TITLE=Educational Agent
VITE_APP_VERSION=1.0.0

# Authentication (if required)
VITE_AUTH_ENABLED=false
VITE_AUTH_ENDPOINT=/auth/token/

# Feature Flags
VITE_ENABLE_MOCK_API=true
VITE_ENABLE_ANALYTICS=false
```

## 🛠 Development

### Starting the Development Server

```bash
# Start the development server
bun run dev
```

The application will be available at: `http://localhost:5173`

### Development Commands

```bash
# Start development server
bun run dev

# Run type checking
bun run type-check

# Run linting
bun run lint

# Fix linting issues automatically
bun run lint:fix

# Format code with Prettier
bun run format

# Run all checks (type-check + lint)
bun run check
```

### Hot Reload

The development server supports hot module replacement (HMR):
- React components update instantly
- CSS changes reflect immediately
- TypeScript errors show in the console

## 🔗 Django Backend Integration

### Prerequisites for Backend Connection

Your Django backend should provide the following API endpoints:

```python
# Django URLs (urls.py)
urlpatterns = [
    path('api/chat/start/', views.start_chat_session, name='start_chat'),
    path('api/chat/message/', views.send_message, name='send_message'),
    path('api/chat/history/<str:session_id>/', views.get_chat_history, name='chat_history'),
    path('api/chat/end/<str:session_id>/', views.end_chat_session, name='end_chat'),
    path('api/education-levels/', views.get_education_levels, name='education_levels'),
    path('api/health/', views.health_check, name='health_check'),
]
```

### CORS Configuration

Configure Django to allow frontend requests:

```python
# settings.py
INSTALLED_APPS = [
    # ... other apps
    'corsheaders',
]

MIDDLEWARE = [
    # ... other middleware
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
]

# Allow frontend domain
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",  # Development
    "https://your-frontend-domain.com",  # Production
]
```

### API Integration Steps

1. **Update API Base URL**:
   ```bash
   # In .env file
   VITE_API_BASE_URL=http://your-django-server:8000/api
   ```

2. **Disable Mock API**:
   ```bash
   # In .env file
   VITE_ENABLE_MOCK_API=false
   ```

3. **Configure Authentication** (if needed):
   ```typescript
   // In your application
   import { integrateWithDjango } from './services/api';

   // Set authentication token
   integrateWithDjango.setAuthToken('your-jwt-token');
   ```

4. **Test Connection**:
   ```typescript
   import { integrateWithDjango } from './services/api';

   // Check if backend is accessible
   const isConnected = await integrateWithDjango.checkConnection();
   console.log('Backend connected:', isConnected);
   ```

## 🏗 Building for Production

### Create Production Build

```bash
# Build the application for production
bun run build
```

This creates a `dist/` folder with optimized files:
- Minified JavaScript and CSS
- Optimized images and assets
- Source maps for debugging

### Preview Production Build

```bash
# Preview the production build locally
bun run preview
```

## 🚀 Deployment Options

### Option 1: Static Hosting (Recommended)

#### Netlify Deployment

1. **Build the project**:
   ```bash
   bun run build
   ```

2. **Deploy to Netlify**:
   - Drag and drop the `dist/` folder to Netlify
   - Or use Netlify CLI:
     ```bash
     npx netlify-cli deploy --prod --dir=dist
     ```

#### Vercel Deployment

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

#### GitHub Pages

1. **Build and deploy script**:
   ```bash
   bun run build
   npx gh-pages -d dist
   ```

### Option 2: Server Deployment

#### Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # API Proxy (if serving from same domain)
    location /api/ {
        proxy_pass http://your-django-server:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Apache Configuration

```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /path/to/dist

    <Directory /path/to/dist>
        AllowOverride All
        Require all granted
    </Directory>

    # Fallback for SPA routing
    FallbackResource /index.html
</VirtualHost>
```

### Option 3: Docker Deployment

Create a `Dockerfile`:

```dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app
COPY package.json bun.lockb ./
RUN npm install -g bun && bun install
COPY . .
RUN bun run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t educational-agent-frontend .
docker run -p 80:80 educational-agent-frontend
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_BASE_URL` | Django backend URL | `http://localhost:8000/api` | Yes |
| `VITE_APP_TITLE` | Application title | `Educational Agent` | No |
| `VITE_ENABLE_MOCK_API` | Use mock responses | `true` | No |
| `VITE_AUTH_ENABLED` | Enable authentication | `false` | No |

### Customization

#### Changing Colors and Branding

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    }
  }
}
```

#### Modifying Educational Levels

Edit `src/components/EducationLevels.tsx` to add or modify levels:

```typescript
const educationLevels = [
  {
    level: 'custom-level' as EducationLevel,
    title: 'Custom Level',
    description: 'Your custom educational level',
    icon: (/* your icon */)
  },
  // ... existing levels
];
```

## 🧪 Testing

### Running Tests

```bash
# Run unit tests
bun run test

# Run tests with coverage
bun run test:coverage

# Run tests in watch mode
bun run test:watch
```

### Manual Testing Checklist

- [ ] All educational level cards are clickable
- [ ] Chat interface loads correctly
- [ ] Messages send and receive properly
- [ ] Responsive design works on mobile
- [ ] Accessibility features work (keyboard navigation)
- [ ] API integration functions correctly

## 🔍 Troubleshooting

### Common Issues

#### 1. Development Server Won't Start

```bash
# Clear node modules and reinstall
rm -rf node_modules bun.lockb
bun install
```

#### 2. API Connection Issues

- Check if Django backend is running
- Verify CORS configuration
- Check API base URL in `.env`
- Test with mock API first: `VITE_ENABLE_MOCK_API=true`

#### 3. Build Errors

```bash
# Check TypeScript errors
bun run type-check

# Check for linting issues
bun run lint
```

#### 4. Styling Issues

```bash
# Rebuild Tailwind CSS
bun run dev
```

### Getting Help

1. Check the console for error messages
2. Verify environment variables are set correctly
3. Test with mock API to isolate backend issues
4. Check browser network tab for failed requests

## 📊 Performance Optimization

### Bundle Analysis

```bash
# Analyze bundle size
bun run build
bunx vite-bundle-analyzer dist/stats.html
```

### Optimization Tips

1. **Lazy Loading**: Components are already set up for code splitting
2. **Image Optimization**: Use WebP format for images
3. **Caching**: Configure proper cache headers
4. **CDN**: Use a CDN for static assets

## 🔐 Security Considerations

### Production Security Checklist

- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Authentication tokens secured
- [ ] API endpoints protected
- [ ] Input validation implemented
- [ ] XSS protection enabled

### Security Headers

Configure your web server with security headers:

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
```

## 📞 Support

For additional help:

1. Check the README.md for feature documentation
2. Review the code comments for implementation details
3. Test with the provided mock API first
4. Ensure Django backend is properly configured

## 🔄 Updates and Maintenance

### Updating Dependencies

```bash
# Check for outdated packages
bun outdated

# Update all dependencies
bun update

# Update specific package
bun add package-name@latest
```

### Version Management

```bash
# Tag a new version
git tag v1.1.0
git push origin v1.1.0
```

This completes the setup and deployment instructions for the Educational Agent Frontend!
