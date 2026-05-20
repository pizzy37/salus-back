# SALUS Backend

API backend for the SALUS project of FSR Robotic Club 2024.

## Stack
- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT Authentication
- bcrypt
- dotenv
- CORS
- Helmet
- Morgan
- Express Validator
- MVC Architecture
- REST API
- ES Modules

## Structure
```
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/
│   ├── services/
│   ├── utils/
│   ├── validations/
│   ├── prisma/
│   ├── app.js
│   └── server.js
├── .env
├── package.json
├── prisma/schema.prisma
└── README.md
```

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Configurer la base de données PostgreSQL dans `.env`.

3. Générer Prisma et migrer :
```bash
npm run prisma:generate
npm run prisma:migrate
```

4. Lancer le serveur en mode développement :
```bash
npm run dev
```

## API Endpoints

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`

### Profile
- GET `/api/profile`
- PUT `/api/profile`

### Vehicle
- GET `/api/vehicle`
- PUT `/api/vehicle`

### Medical Data
- GET `/api/medical`
- PUT `/api/medical`

### Emergency Contact
- GET `/api/emergency-contact`
- PUT `/api/emergency-contact`

### Alerts
- POST `/api/alerts`
- PUT `/api/alerts/:id/cancel`
- GET `/api/alerts`
- GET `/api/alerts/:id`

### Settings
- GET `/api/settings`
- PUT `/api/settings`

### Admin
- GET `/api/admin/users`
- GET `/api/admin/users/:id`
- DELETE `/api/admin/users/:id`
- GET `/api/admin/alerts`
- GET `/api/admin/stats`

## Security
- Authenticated routes require `Authorization: Bearer <token>`.
- Passwords are hashed with bcrypt.
- Role-based access control: `conducteur` and `admin`.

## Response Format

### Success
```json
{
  "success": true,
  "data": {},
  "message": "Opération réussie"
}
```

### Error
```json
{
  "success": false,
  "message": "Erreur"
}
```
