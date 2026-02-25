# CRM Pro - React Academic Project

## English

### Overview
CRM Pro is a frontend academic CRM application built with React, TypeScript, and Vite. It helps teams manage clients, opportunities, and follow-up activities, and includes a dashboard with visual business metrics.

### Main Features
- Client management: list, create, update, activate/inactivate, and view details.
- Opportunity management: list, create, update, delete, and view details.
- Follow-up management: list, create, update, and delete follow-up activities.
- Dashboard with KPI cards and charts (status, business line, and bar metrics).
- Pagination for large data tables.
- Responsive layout with sidebar navigation.

### Tech Stack
- React 18 + TypeScript
- Vite 5
- React Router DOM
- Tailwind CSS
- Material UI + Lucide Icons + React Icons
- React Query
- Recharts
- Axios / Fetch API

### Project Structure
```text
src/
  components/
    clients/
    opportunities/
    followUps/
    graphics/
  layouts/
  pages/
  routes/
  services/
  types/
```

### Environment Variables
Create a `.env` file with:

```env
VITE_API_URL=https://react-academic-project-api.onrender.com
```

### Installation and Run
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

### Available Scripts
- `npm run dev`: start development server.
- `npm run build`: type-check and build project.
- `npm run lint`: run ESLint.
- `npm run preview`: preview production build.

### Main Routes
- `/` Clients page
- `/clientes/nuevo` Create client
- `/ClientesDetails` Client details
- `/OpportunitiesPage` Opportunities page
- `/oportunidad/nueva` Create opportunity
- `/OppDetailsPage` Opportunity details
- `/FollowPage` Follow-up page
- `/Dashboard` Dashboard

---

## Espanol

### Descripcion General
CRM Pro es una aplicacion frontend academica tipo CRM construida con React, TypeScript y Vite. Ayuda a los equipos a gestionar clientes, oportunidades y actividades de seguimiento, e incluye un dashboard con metricas visuales del negocio.

### Funcionalidades Principales
- Gestion de clientes: listar, crear, actualizar, activar/inactivar y ver detalle.
- Gestion de oportunidades: listar, crear, actualizar, eliminar y ver detalle.
- Gestion de seguimientos: listar, crear, actualizar y eliminar actividades de seguimiento.
- Dashboard con tarjetas KPI y graficos (estado, linea de negocio y metricas en barras).
- Paginacion para tablas con grandes volumenes de datos.
- Layout responsivo con navegacion lateral.

### Stack Tecnologico
- React 18 + TypeScript
- Vite 5
- React Router DOM
- Tailwind CSS
- Material UI + Lucide Icons + React Icons
- React Query
- Recharts
- Axios / Fetch API

### Estructura del Proyecto
```text
src/
  components/
    clients/
    opportunities/
    followUps/
    graphics/
  layouts/
  pages/
  routes/
  services/
  types/
```

### Variables de Entorno
Crea un archivo `.env` con:

```env
VITE_API_URL=https://react-academic-project-api.onrender.com
```

### Instalacion y Ejecucion
```bash
npm install
npm run dev
```

### Build de Produccion
```bash
npm run build
npm run preview
```

### Scripts Disponibles
- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: valida tipos y compila el proyecto.
- `npm run lint`: ejecuta ESLint.
- `npm run preview`: previsualiza el build de produccion.

### Rutas Principales
- `/` pagina de clientes
- `/clientes/nuevo` crear cliente
- `/ClientesDetails` detalle de cliente
- `/OpportunitiesPage` pagina de oportunidades
- `/oportunidad/nueva` crear oportunidad
- `/OppDetailsPage` detalle de oportunidad
- `/FollowPage` pagina de seguimiento
- `/Dashboard` dashboard
