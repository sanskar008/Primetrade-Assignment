# Quick Start Guide

## 🚀 Run with Docker (Easiest)

```bash
# Start everything
docker-compose up -d

# Access the application
# Frontend: http://localhost
# Backend: http://localhost:5000
# API Docs: http://localhost:5000/api-docs

# Stop
docker-compose down
```

## 🔧 Manual Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 📖 Usage

1. **Register** at http://localhost (or http://localhost:3000 if manual setup)
2. **Login** with your credentials
3. **Create tasks** using the dashboard
4. **Test API** at http://localhost:5000/api-docs

## 🧪 Testing

### Postman

1. Import `PrimeTrade-API.postman_collection.json`
2. Set `BASE_URL = http://localhost:5000`
3. Run register/login to get token
4. Test all endpoints

### Default Test Accounts

After first run, create:

- User: user@test.com / password123
- Admin: admin@test.com / admin123

## 📝 Key Features

✅ JWT Authentication  
✅ Role-Based Access Control (USER/ADMIN)  
✅ Task CRUD with ownership validation  
✅ Swagger documentation  
✅ Docker containerization  
✅ Production-ready architecture
