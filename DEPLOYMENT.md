# Deployment Strategy

## Backend Deployment (Node.js + MongoDB)

### Option 1: Heroku + MongoDB Atlas

1. **Setup MongoDB Atlas:**
   - Create account at mongodb.com/cloud/atlas
   - Create cluster (free tier available)
   - Get connection string
   - Whitelist IP addresses (0.0.0.0/0 for Heroku)

2. **Deploy to Heroku:**
   ```bash
   # Install Heroku CLI
   cd backend
   heroku create bookstore-api
   heroku config:set MONGODB_URI=your_atlas_connection_string
   heroku config:set JWT_ACCESS_SECRET=your_secret
   heroku config:set JWT_REFRESH_SECRET=your_refresh_secret
   heroku config:set FRONTEND_URL=https://your-frontend-domain.com
   heroku config:set NODE_ENV=production
   git push heroku main
   ```

3. **Environment Variables:**
   - Set all required env vars in Heroku dashboard
   - Use strong, random secrets for JWT

### Option 2: AWS EC2 + MongoDB Atlas

1. **Launch EC2 Instance:**
   - Ubuntu 20.04 LTS
   - Security Group: Allow ports 22, 80, 443, 5000

2. **Setup Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Setup PM2:**
   ```bash
   sudo npm install -g pm2
   pm2 start src/server.js --name bookstore-api
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx (Reverse Proxy):**
   ```nginx
   server {
       listen 80;
       server_name api.yourdomain.com;
       
       location / {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Setup SSL (Let's Encrypt):**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d api.yourdomain.com
   ```

### Option 3: Docker Deployment

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   EXPOSE 5000
   CMD ["node", "src/server.js"]
   ```

2. **Create docker-compose.yml:**
   ```yaml
   version: '3.8'
   services:
     api:
       build: ./backend
       ports:
         - "5000:5000"
       environment:
         - MONGODB_URI=mongodb://mongo:27017/bookstore
         - NODE_ENV=production
       depends_on:
         - mongo
     
     mongo:
       image: mongo:6
       volumes:
         - mongo-data:/data/db
   
   volumes:
     mongo-data:
   ```

3. **Deploy:**
   ```bash
   docker-compose up -d
   ```

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   cd frontend
   vercel
   ```

3. **Environment Variables:**
   - Set `REACT_APP_API_URL` in Vercel dashboard

### Option 2: Netlify

1. **Build:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy:**
   - Drag and drop `build` folder to Netlify
   - Or use Netlify CLI:
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=build
   ```

3. **Environment Variables:**
   - Set in Netlify dashboard → Site settings → Environment variables

### Option 3: AWS S3 + CloudFront

1. **Build:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload to S3:**
   ```bash
   aws s3 sync build/ s3://your-bucket-name
   ```

3. **Setup CloudFront:**
   - Create distribution
   - Point to S3 bucket
   - Enable HTTPS

## Production Checklist

### Backend:
- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secrets (32+ characters)
- [ ] Enable HTTPS
- [ ] Setup CORS for frontend domain only
- [ ] Enable rate limiting
- [ ] Setup logging (Winston/Morgan)
- [ ] Setup error tracking (Sentry)
- [ ] Use environment variables for all secrets
- [ ] Setup database backups
- [ ] Enable MongoDB authentication

### Frontend:
- [ ] Set `REACT_APP_API_URL` to production API
- [ ] Enable HTTPS
- [ ] Setup error boundary
- [ ] Optimize images
- [ ] Enable compression
- [ ] Setup CDN for static assets
- [ ] Add analytics (optional)

### Security:
- [ ] Use HTTPS everywhere
- [ ] Validate all inputs
- [ ] Sanitize user inputs
- [ ] Use parameterized queries
- [ ] Implement rate limiting
- [ ] Regular security updates
- [ ] Use strong passwords
- [ ] Enable MongoDB authentication
- [ ] Restrict database access by IP

## Monitoring

1. **Application Monitoring:**
   - Uptime monitoring (UptimeRobot, Pingdom)
   - Error tracking (Sentry)
   - Performance monitoring (New Relic, DataDog)

2. **Database Monitoring:**
   - MongoDB Atlas provides built-in monitoring
   - Set up alerts for high CPU/memory usage

3. **Logs:**
   - Use centralized logging (Loggly, Papertrail)
   - Or cloud provider logs (CloudWatch, Heroku logs)

## Scaling

1. **Horizontal Scaling:**
   - Use load balancer (AWS ALB, Nginx)
   - Deploy multiple backend instances
   - Use PM2 cluster mode or Kubernetes

2. **Database Scaling:**
   - MongoDB Atlas auto-scaling
   - Read replicas for read-heavy workloads
   - Sharding for very large datasets

3. **Caching:**
   - Redis for session storage
   - CDN for static assets
   - Cache frequently accessed data

