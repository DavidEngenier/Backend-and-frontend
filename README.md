# Dashboard Management System

Sistema web completo compuesto por un frontend desarrollado con Next.js y un backend desarrollado con NestJS. La aplicación permite la gestión de usuarios, autenticación segura, administración de recursos y visualización de información mediante un dashboard interactivo.

## 🏗️ Arquitectura del Proyecto

```text
dashboard-system/
│
├── frontend/     → Next.js
├── backend/      → NestJS
└── database/     → PostgreSQL
```

### Flujo de Comunicación

```text
┌─────────────┐
│   Next.js   │
│  Frontend   │
└──────┬──────┘
       │ HTTP Requests
       ▼
┌─────────────┐
│   NestJS    │
│   Backend   │
└──────┬──────┘
       │ Prisma ORM
       ▼
┌─────────────┐
│ PostgreSQL  │
│  Database   │
└─────────────┘
```

El frontend consume la API REST proporcionada por NestJS mediante peticiones HTTP utilizando Axios o Fetch.

---

## 🚀 Tecnologías Utilizadas

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Zod

### Backend

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Bcrypt

### Base de Datos

- PostgreSQL

---

## 📋 Requisitos

- Node.js v18+
- PostgreSQL
- npm o yarn
- Git

---

# ⚙️ Configuración Backend

## Instalación

```bash
cd backend
npm install
```

## Variables de Entorno

Crear archivo `.env`

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dashboard"

JWT_SECRET="secret_key"

PORT=3000
```

## Migraciones

```bash
npx prisma migrate dev
```

## Generar Prisma Client

```bash
npx prisma generate
```

## Ejecutar Backend

```bash
npm run start:dev
```

Servidor disponible en:

```text
http://localhost:3000
```

---

# ⚙️ Configuración Frontend

## Instalación

```bash
cd frontend
npm install
```

## Variables de Entorno

Crear archivo `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Ejecutar Frontend

```bash
npm run dev
```

Aplicación disponible en:

```text
http://localhost:3001
```

---

# 🔗 Conexión Frontend ↔ Backend

La comunicación se realiza mediante peticiones HTTP hacia la API de NestJS.

Ejemplo de configuración:

```typescript
import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

Ejemplo de consumo:

```typescript
const response = await api.get("/users");
```

---

# 🔐 Autenticación

El backend genera tokens JWT después del inicio de sesión.

### Login

```http
POST /auth/login
```

Respuesta:

```json
{
  "access_token": "jwt_token"
}
```

### Uso del Token

```http
Authorization: Bearer jwt_token
```

El frontend almacena el token y lo envía automáticamente en las solicitudes protegidas.

---

# 📂 Estructura del Proyecto

## Frontend

```text
frontend/src
├── app
├── components
├── services
├── hooks
├── lib
└── types
```

## Backend

```text
backend/src
├── auth
├── users
├── prisma
├── common
├── config
└── modules
```

---

# 📊 Funcionalidades

- Autenticación JWT
- Inicio y cierre de sesión
- Gestión de usuarios
- Dashboard administrativo
- Consumo de API REST
- Roles y permisos
- Validación de formularios
- Diseño responsive
- Integración con PostgreSQL

---

# 🧪 Desarrollo

Ejecutar backend:

```bash
cd backend
npm run start:dev
```

Ejecutar frontend:

```bash
cd frontend
npm run dev
```

---

# 🌎 Despliegue

### Frontend

- Vercel
- Netlify
- VPS

### Backend

- VPS
- Docker
- AWS
- DigitalOcean

### Base de Datos

- PostgreSQL local
- Supabase
- Railway
- Neon

---

# 👨‍💻 Autor

Desarrollado por David Campos.

## 📄 Licencia

MIT License.
