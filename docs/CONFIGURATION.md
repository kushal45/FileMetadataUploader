# Dynamic Configuration Setup Guide

This guide explains how to configure the application using environment variables for different environments.

## Backend Configuration

### 1. Create your `.env` file
```bash
cd backend
cp .env.example .env
```

### 2. Configure CORS Origins

The `CORS_ORIGIN` environment variable supports multiple formats:

#### Single Origin
```env
CORS_ORIGIN=http://localhost:5173
```

#### Multiple Origins (Comma-separated)
```env
CORS_ORIGIN=http://localhost:5173,http://localhost:5174,https://myapp.com
```

#### Allow All Origins (Development Only!)
```env
CORS_ORIGIN=*
```
⚠️ **Warning**: Never use `*` in production! It's a security risk.

### 3. Environment-Specific Configurations

#### Development
```env
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

#### Production
```env
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://your-frontend-domain.com,https://www.your-frontend-domain.com
```

## Frontend Configuration

### 1. Create your `.env` file
```bash
cd frontend
cp .env.example .env
```

### 2. Configure API URL

#### Development
```env
VITE_API_URL=http://localhost:3001
```

#### Production
```env
VITE_API_URL=https://your-production-api.com
```

### 3. Environment Files for Different Stages

Vite supports multiple environment files:

- `.env` - Loaded in all cases
- `.env.local` - Loaded in all cases, ignored by git
- `.env.development` - Only loaded in development
- `.env.production` - Only loaded in production

**Example `.env.development`:**
```env
VITE_API_URL=http://localhost:3001
```

**Example `.env.production`:**
```env
VITE_API_URL=https://api.yourdomain.com
```

## Best Practices

### 1. Never Commit `.env` Files
Always keep `.env` files in `.gitignore`:
```gitignore
# Environment files
.env
.env.local
.env.*.local
```

### 2. Document Required Variables
Keep `.env.example` files updated with:
- All required variables
- Clear descriptions
- Example values (non-sensitive)

### 3. Use Different Configs Per Environment
- **Development**: Use localhost URLs, enable debugging
- **Staging**: Use staging URLs, moderate logging
- **Production**: Use production URLs, minimal logging, strict CORS

### 4. Validate Environment Variables
The backend uses NestJS ConfigService which:
- Loads environment variables automatically
- Provides type-safe access
- Supports validation (can be extended)

### 5. Security Considerations
- Never hardcode sensitive data (API keys, passwords)
- Use specific origins in production, never `*`
- Keep credentials out of version control
- Rotate secrets regularly

## Deployment Guide

### Backend Deployment
1. Set environment variables in your hosting platform (Heroku, AWS, etc.)
2. Ensure `CORS_ORIGIN` includes your frontend domain(s)
3. Use strong database credentials
4. Enable HTTPS in production

### Frontend Deployment
1. Build with the correct environment:
   ```bash
   npm run build
   ```
2. The build process will use `.env.production`
3. Ensure the API URL points to your production backend

## Troubleshooting

### CORS Errors
- Verify `CORS_ORIGIN` includes your frontend URL
- Check for typos (no trailing slashes)
- Ensure no extra spaces in comma-separated values
- Restart backend after changing `.env`

### API Connection Errors
- Verify `VITE_API_URL` is correct
- Check if backend is running
- Ensure ports match
- Check firewall/network settings

## Example: Full Setup

**Backend `.env`:**
```env
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=file_metadata_db
REDIS_HOST=localhost
REDIS_PORT=6379
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:3001
```

After creating these files, restart both servers for changes to take effect.
