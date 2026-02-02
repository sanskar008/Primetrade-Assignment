# 🚀 PrimeTrade Backend Assignment

A production-ready REST API with JWT authentication, Role-Based Access Control (RBAC), and a clean React frontend for task management.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Scalability](#scalability)
- [Project Structure](#project-structure)

## ✨ Features

### Backend

- ✅ JWT-based authentication with bcrypt password hashing
- ✅ Role-Based Access Control (USER, ADMIN)
- ✅ RESTful CRUD API for task management
- ✅ Input validation with Zod
- ✅ Centralized error handling
- ✅ Request rate limiting
- ✅ Swagger/OpenAPI documentation
- ✅ PostgreSQL database with Sequelize ORM
- ✅ Winston logger for structured logging
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Pagination support

### Frontend

- ✅ React + TypeScript
- ✅ User registration & login
- ✅ Secure JWT token management
- ✅ Protected dashboard
- ✅ Full CRUD operations for tasks
- ✅ Clean, responsive UI
- ✅ Error handling & validation

## 🛠 Tech Stack

### Backend

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL 15
- **ORM**: Sequelize
- **Authentication**: JWT + bcrypt
- **Validation**: Zod
- **Documentation**: Swagger (swagger-ui-express)
- **Security**: Helmet, CORS, express-rate-limit
- **Logging**: Winston

### Frontend

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Routing**: React Router v6

### DevOps

- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL (containerized)
- **Reverse Proxy**: Nginx

## 🏗 Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Frontend  │ ───> │   Backend   │ ───> │  PostgreSQL │
│  (React)    │      │  (Express)  │      │  Database   │
└─────────────┘      └─────────────┘      └─────────────┘
     Port 80              Port 5000            Port 5432
```

### Backend Architecture

**Layered Architecture Pattern:**

- **Routes**: Define API endpoints
- **Controllers**: Handle HTTP requests/responses
- **Services**: Business logic layer
- **Models**: Database entities
- **Middlewares**: Auth, validation, error handling
- **Utils**: Logger, helpers

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 15+ (or use Docker)
- npm or yarn

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd primetrade-assignment

# Start all services
docker-compose up -d

# Backend: http://localhost:5000
# Frontend: http://localhost
# API Docs: http://localhost:5000/api-docs
```

### Option 2: Manual Setup

#### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=primetrade_db
# DB_USER=postgres
# DB_PASSWORD=your_password
# JWT_SECRET=your_secret_key

# Run in development mode
npm run dev

# Build for production
npm run build
npm start
```

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build
npm run preview
```

## 📚 API Documentation

### Swagger UI

Once the backend is running, visit: **http://localhost:5000/api-docs**

### Postman Collection

Import `PrimeTrade-API.postman_collection.json` into Postman.

Set environment variables:

- `BASE_URL`: http://localhost:5000
- `TOKEN`: (will be set after login)

### Key Endpoints

#### Authentication

```
POST /api/v1/auth/register - Register new user
POST /api/v1/auth/login    - Login user
```

#### Tasks (Protected)

```
POST   /api/v1/tasks      - Create task
GET    /api/v1/tasks      - Get all tasks (paginated)
GET    /api/v1/tasks/:id  - Get task by ID
PUT    /api/v1/tasks/:id  - Update task
DELETE /api/v1/tasks/:id  - Delete task
```

#### Health Check

```
GET /health - Server health status
```

### Authentication Flow

1. **Register**: `POST /api/v1/auth/register`

   ```json
   {
     "email": "user@example.com",
     "password": "password123",
     "role": "USER"
   }
   ```

2. **Login**: `POST /api/v1/auth/login`

   ```json
   {
     "email": "user@example.com",
     "password": "password123"
   }
   ```

3. **Response**:

   ```json
   {
     "success": true,
     "data": {
       "user": { "id": 1, "email": "user@example.com", "role": "USER" },
       "token": "eyJhbGciOiJIUzI1NiIs..."
     }
   }
   ```

4. **Use Token**: Add to Authorization header:
   ```
   Authorization: Bearer <token>
   ```

### RBAC Rules

- **USER**: Can only CRUD their own tasks
- **ADMIN**: Can view and manage all tasks

## 🔒 Security

### Implemented Security Measures

1. **Authentication**
   - JWT tokens with expiration (7 days default)
   - bcrypt password hashing (10 salt rounds)
   - Token stored client-side (localStorage with XSS mitigation)

2. **Authorization**
   - Role-Based Access Control (RBAC)
   - Middleware checks for protected routes
   - User-level data isolation

3. **Input Validation**
   - Zod schema validation for all inputs
   - SQL injection prevention via Sequelize ORM
   - XSS protection via input sanitization

4. **Security Headers**
   - Helmet.js for secure HTTP headers
   - CORS policy enforcement
   - Rate limiting (100 requests per 15 minutes)

5. **Error Handling**
   - No sensitive data in error responses
   - Centralized error handler
   - Production vs development error details

### Security Best Practices

✅ **DO:**

- Use environment variables for secrets
- Rotate JWT secrets regularly
- Use HTTPS in production
- Implement refresh tokens for long sessions
- Add request logging for audit trails
- Use prepared statements (Sequelize default)

❌ **DON'T:**

- Commit `.env` files
- Store passwords in plain text
- Expose stack traces in production
- Use weak JWT secrets

### Trade-offs & Decisions

| Decision                | Reason                                  | Alternative                               |
| ----------------------- | --------------------------------------- | ----------------------------------------- |
| JWT in localStorage     | Simple implementation, good for demo    | HTTP-only cookies (better XSS protection) |
| Password min 6 chars    | Balance usability & security            | Enforce 12+ chars, complexity rules       |
| No refresh tokens       | Simplicity for demo scope               | Implement refresh token rotation          |
| Rate limiting 100/15min | Prevent abuse while allowing normal use | Adaptive rate limiting                    |

## 📈 Scalability

### Current Architecture Strengths

✅ **Stateless API**: JWT-based auth allows horizontal scaling  
✅ **Database Connection Pooling**: Sequelize pool (max 5 connections)  
✅ **Layered Architecture**: Easy to split into microservices  
✅ **Docker**: Containerized for consistent deployment

### Scaling Strategies

#### 1. Horizontal Scaling (Recommended)

```
┌─────────────┐
│ Load        │
│ Balancer    │ (Nginx/AWS ALB)
└──────┬──────┘
       │
   ┌───┴────┬────────┬────────┐
   │        │        │        │
┌──▼──┐ ┌──▼──┐ ┌──▼──┐ ┌──▼──┐
│ API │ │ API │ │ API │ │ API │
│ Node│ │ Node│ │ Node│ │ Node│
└──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘
   └───────┴────────┴────────┘
              │
        ┌─────▼─────┐
        │ PostgreSQL│
        │  Primary  │
        └─────┬─────┘
              │
        ┌─────▼─────┐
        │ Read       │
        │ Replicas   │
        └───────────┘
```

**Implementation:**

- Deploy multiple backend instances
- Use Nginx/HAProxy for load balancing
- Session-less design (JWT) enables any server to handle requests
- Database read replicas for read-heavy operations

#### 2. Redis Caching

```typescript
// Cache frequent queries
const getCachedTasks = async (userId: number) => {
  const cacheKey = `tasks:user:${userId}`;
  const cached = await redis.get(cacheKey);

  if (cached) return JSON.parse(cached);

  const tasks = await Task.findAll({ where: { userId } });
  await redis.setex(cacheKey, 300, JSON.stringify(tasks));

  return tasks;
};
```

**Benefits:**

- Reduce database load
- Faster response times
- Cache invalidation on updates

#### 3. Database Optimization

**Current:**

- PostgreSQL with Sequelize
- Connection pooling

**Improvements:**

- Add database indexes on frequently queried columns
  ```sql
  CREATE INDEX idx_tasks_userId ON tasks(userId);
  CREATE INDEX idx_tasks_status ON tasks(status);
  ```
- Implement read replicas for GET requests
- Use database sharding for multi-tenancy

#### 4. Microservices Split

```
┌──────────────┐    ┌──────────────┐
│ Auth Service │    │ Task Service │
│   (Node.js)  │    │   (Node.js)  │
└──────┬───────┘    └──────┬───────┘
       │                   │
┌──────▼───────┐    ┌──────▼───────┐
│ Users DB     │    │ Tasks DB     │
│ (PostgreSQL) │    │ (PostgreSQL) │
└──────────────┘    └──────────────┘
```

**When to split:**

- Auth service: User management, JWT issuance
- Task service: Task CRUD operations
- Communication via REST or message queue (RabbitMQ/Kafka)

#### 5. CI/CD & Deployment

**Recommended Setup:**

```yaml
# GitHub Actions / GitLab CI
- Automated testing
- Docker image builds
- Push to container registry (Docker Hub, ECR)
- Deploy to Kubernetes (EKS, GKE, AKS)
- Auto-scaling based on CPU/memory
```

**Kubernetes Deployment:**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: primetrade-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: primetrade-api
  template:
    spec:
      containers:
        - name: api
          image: primetrade/backend:latest
          env:
            - name: DB_HOST
              valueFrom:
                secretKeyRef:
                  name: db-secret
                  key: host
```

#### 6. Monitoring & Observability

**Tools:**

- **Logging**: Winston → ELK Stack / Datadog
- **Metrics**: Prometheus + Grafana
- **APM**: New Relic / Datadog
- **Error Tracking**: Sentry

**Example Metrics:**

- Request rate (req/sec)
- Response time (p50, p95, p99)
- Error rate
- Database query performance

### Cost vs Performance Trade-offs

| Approach                     | Cost    | Complexity | Performance Gain    |
| ---------------------------- | ------- | ---------- | ------------------- |
| Single instance              | Low     | Low        | Baseline            |
| Horizontal scaling (3 nodes) | Medium  | Medium     | 3x throughput       |
| + Redis caching              | Medium+ | Medium     | 5-10x read speed    |
| + DB replicas                | High    | High       | 3-5x read capacity  |
| Microservices                | High    | Very High  | Independent scaling |

### Recommended Scaling Path

1. **0-10k users**: Current single-instance setup
2. **10k-100k users**: Add Redis cache + horizontal scaling (3-5 nodes)
3. **100k-1M users**: Database read replicas + CDN for static assets
4. **1M+ users**: Microservices + message queues + auto-scaling

## 📁 Project Structure

```
primetrade-assignment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts       # DB connection
│   │   │   └── swagger.ts        # API docs config
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   └── task.controller.ts
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.ts  # JWT verification
│   │   │   ├── errorHandler.ts     # Global error handler
│   │   │   └── validate.ts         # Input validation
│   │   ├── models/
│   │   │   ├── User.ts             # User entity
│   │   │   └── Task.ts             # Task entity
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── task.routes.ts
│   │   │   └── index.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts     # Auth business logic
│   │   │   └── task.service.ts     # Task business logic
│   │   ├── utils/
│   │   │   └── logger.ts           # Winston logger
│   │   ├── validators/
│   │   │   ├── auth.validator.ts   # Zod schemas
│   │   │   └── task.validator.ts
│   │   ├── app.ts                  # Express app setup
│   │   └── server.ts               # Entry point
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskCard.tsx
│   │   │   └── TaskModal.tsx
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── services/
│   │   │   ├── api.ts              # Axios instance
│   │   │   ├── authService.ts      # Auth API calls
│   │   │   └── taskService.ts      # Task API calls
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.ts
│
├── docker-compose.yml
├── PrimeTrade-API.postman_collection.json
└── README.md
```

## 🧪 Testing the Application

### Using Frontend UI

1. **Start application**: `docker-compose up -d`
2. **Open browser**: http://localhost
3. **Register**: Create account with email/password
4. **Login**: Use credentials to login
5. **Create tasks**: Add, edit, delete tasks
6. **Test RBAC**: Create ADMIN user, verify access to all tasks

### Using Postman

1. Import collection: `PrimeTrade-API.postman_collection.json`
2. Set `BASE_URL` variable: `http://localhost:5000`
3. Run "Register User" request
4. Copy token from response
5. Set `TOKEN` variable
6. Test protected endpoints

### Using Swagger

1. Open: http://localhost:5000/api-docs
2. Click "Authorize" button
3. Enter: `Bearer <your-token>`
4. Try endpoints interactively

## 🐛 Troubleshooting

### Database Connection Issues

```bash
# Check PostgreSQL is running
docker ps | grep postgres

# View backend logs
docker logs primetrade-backend

# Reset database
docker-compose down -v
docker-compose up -d
```

### Port Already in Use

```bash
# Check what's using port 5000
netstat -ano | findstr :5000   # Windows
lsof -i :5000                  # macOS/Linux

# Kill process or change port in .env
```

## 📝 Environment Variables

### Backend (.env)

```env
NODE_ENV=development          # development | production
PORT=5000                     # Server port

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=primetrade_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_secret_key    # CHANGE IN PRODUCTION!
JWT_EXPIRE=7d

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000   # 15 minutes
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=http://localhost:3000
```

## 🚢 Production Deployment

### Pre-deployment Checklist

- [ ] Change `JWT_SECRET` to strong random value
- [ ] Set `NODE_ENV=production`
- [ ] Enable HTTPS/TLS
- [ ] Configure production database
- [ ] Set strong database passwords
- [ ] Configure CORS for production domain
- [ ] Set up monitoring & logging
- [ ] Implement backup strategy
- [ ] Add health check endpoints
- [ ] Configure auto-scaling rules

### Deployment Options

1. **AWS**: ECS Fargate + RDS PostgreSQL
2. **Google Cloud**: Cloud Run + Cloud SQL
3. **Azure**: App Service + Azure Database
4. **Heroku**: Heroku Dynos + Heroku Postgres
5. **DigitalOcean**: App Platform + Managed Database
6. **Self-hosted**: Docker Swarm / Kubernetes

## 📞 Support & Contact

For questions or issues:

- Email: backend@primetrade.ai
- GitHub Issues: [Create Issue]

## 📄 License

MIT License - feel free to use for learning and commercial projects.

---

**Built with ❤️ for PrimeTrade.ai Backend Developer Intern Assignment**

_This project demonstrates production-ready backend engineering practices suitable for fintech/crypto trading platforms._
