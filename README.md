# Dashboard Frontend

Frontend desarrollado con Next.js para la administración y gestión de la plataforma. Incluye autenticación, panel administrativo, visualización de datos y comunicación con la API backend.

## 🚀 Tecnologías Utilizadas

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Zod
- JWT Authentication
- Lucide React
- Shadcn/UI (opcional)

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- Node.js v18+
- npm o yarn
- Git

## ⚙️ Instalación

Clona el repositorio:

```bash
git clone https://github.com/usuario/dashboard-frontend.git
```

Ingresa al proyecto:

```bash
cd dashboard-frontend
```

Instala las dependencias:

```bash
npm install
```

## 🔐 Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Si el backend está desplegado:

```env
NEXT_PUBLIC_API_URL=https://api.tudominio.com
```

## ▶️ Ejecutar el Proyecto

Modo desarrollo:

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:3000
```

## 🏗️ Build de Producción

Generar build:

```bash
npm run build
```

Iniciar servidor:

```bash
npm run start
```

## 📂 Estructura del Proyecto

```text
src/
├── app/
│   ├── dashboard/
│   ├── login/
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── forms/
│   └── dashboard/
│
├── services/
│
├── hooks/
│
├── lib/
│
├── types/
│
└── middleware.ts
```

## 🔑 Autenticación

La aplicación utiliza JWT para proteger rutas privadas.

Características:

- Inicio de sesión
- Persistencia de sesión
- Protección de rutas
- Cierre de sesión
- Control de acceso por roles

## 📊 Funcionalidades

- Dashboard administrativo
- Gestión de usuarios
- Gestión de clientes
- Estadísticas en tiempo real
- Formularios validados
- Consumo de API REST
- Diseño responsive
- Manejo de estados de carga y errores

## 🌐 Comunicación con la API

La aplicación consume los servicios del backend mediante:

```typescript
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

## 🎨 Diseño

La interfaz está optimizada para:

- Escritorio
- Tablet
- Dispositivos móviles

## 🧪 Verificación de Código

Ejecutar lint:

```bash
npm run lint
```

## 📦 Despliegue

Puede desplegarse fácilmente en:

- Vercel
- VPS con Docker
- AWS
- DigitalOcean

## 👨‍💻 Autor

Desarrollado por David Campos.

## 📄 Licencia

Este proyecto está bajo la licencia MIT.
