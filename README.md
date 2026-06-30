# Dashboard Backend API

Backend desarrollado con NestJS para la gestión y administración de la plataforma. Proporciona autenticación, gestión de usuarios, control de acceso y operaciones necesarias para el dashboard administrativo.

## 🚀 Tecnologías Utilizadas

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Bcrypt
- Class Validator
- Swagger (opcional)

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- Node.js v18+
- npm o yarn
- PostgreSQL
- Git

## ⚙️ Instalación

Clona el repositorio:

```bash
git clone https://github.com/usuario/repositorio.git
```

Ingresa al proyecto:

```bash
cd dashboard-backend
```

Instala las dependencias:

```bash
npm install
```

## 🔐 Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
DATABASE_URL="postgresql://usuario:password@localhost:5432/database"

JWT_SECRET="tu_clave_secreta"

PORT=3000
```

## 🗄️ Base de Datos

Ejecuta las migraciones:

```bash
npx prisma migrate dev
```

Genera el cliente de Prisma:

```bash
npx prisma generate
```

## ▶️ Ejecutar el Proyecto

Modo desarrollo:

```bash
npm run start:dev
```

Modo producción:

```bash
npm run build
npm run start:prod
```

La API estará disponible en:

```text
http://localhost:3000
```

## 📚 Estructura del Proyecto

```text
src/
├── auth/
├── users/
├── dashboard/
├── prisma/
├── common/
├── config/
├── app.module.ts
└── main.ts
```

## 🔑 Autenticación

La API utiliza autenticación basada en JWT.

Para acceder a rutas protegidas:

```http
Authorization: Bearer <token>
```

## 📌 Principales Funcionalidades

- Registro de usuarios
- Inicio de sesión
- Autenticación JWT
- Gestión de usuarios
- Roles y permisos
- Dashboard administrativo
- CRUD de recursos
- Validación de datos

## 🧪 Pruebas

Ejecutar pruebas unitarias:

```bash
npm run test
```

Ejecutar pruebas e2e:

```bash
npm run test:e2e
```

## 📖 Documentación API

Si Swagger está configurado:

```text
http://localhost:3000/api
```

## 👨‍💻 Autor

Desarrollado por David Campos.

## 📄 Licencia

Este proyecto está bajo la licencia MIT.
