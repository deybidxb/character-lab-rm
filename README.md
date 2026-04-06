# 🌌 Character Lab: Rick and Morty Edition

Bienvenido a **Character Lab RM**, una plataforma diseñada para explorar, filtrar y gestionar los personajes del universo de Rick and Morty. Este proyecto combina estética con arquitectura basada en **Next.js 15+**, **Redux Saga** y **Atomic Design**.

---

## 🚀 Inicio Rápido en Desarrollo

Sigue estos pasos para poner en marcha el proyecto en tu entorno local.

### Pre-requisitos

- **Node.js**: v18.0.0 o superior.
- **npm**: v9.0.0 o superior (de preferencia utilizar bun).

### Paso 1: Instalación de Dependencias

```bash
bun install
```

### Paso 2: Configurar el Backend (Mock API)

El proyecto utiliza `json-server` para la persistencia de favoritos. Debes iniciar el servidor en el puerto **3001**.

```bash
bun run server
```

> [!NOTE]
> Esto iniciará una base de datos local basada en el archivo `db.json`.

### Paso 3: Iniciar el Frontend

En una nueva terminal, ejecuta el servidor de desarrollo de Next.js:

```bash
bun run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Arquitectura y Estructura del Proyecto

El proyecto sigue una estructura modular y escalable para facilitar el mantenimiento y la extensión de funcionalidades.

```bash
character-lab-rm/
├── src/
│   ├── app/            # Next.js App Router (Páginas y API Routes)
│   ├── components/     # Componentes de UI y Layout
│   │   ├── ui/         # Componentes atómicos (Botones, Skeletons, etc.)
│   │   ├── Characters/ # Componentes específicos de personajes
│   │   └── layout/     # Header, Sidebar, Footer
│   ├── features/       # Lógica de dominio (Auth, Favorites)
│   │   ├── favorites/  # Redux Toolkit Slices + Redux Saga
│   │   └── auth/       # Lógica de autenticación
│   ├── store/          # Configuración de Redux Store & Root Saga
│   ├── services/       # Clientes de API y Fetching
│   ├── hooks/          # Custom Hooks de React
│   ├── lib/            # Utilidades y esquemas de validación (Zod)
│   └── types/          # Definiciones de TypeScript
├── public/             # Activos estáticos (Imágenes, Lottie JSONs)
├── db.json             # Base de datos local (json-server)
└── package.json        # Dependencias y scripts
```

### ¿Para qué se usa cada cosa?

- **App Router (`src/app`)**: Maneja el enrutamiento y las API Routes internas que actúan como proxy para evitar problemas de CORS y centralizar la lógica de peticiones.
- **Features (`src/features`)**: Centraliza la lógica de negocio. Cada feature tiene su propio estado (Redux) y sus efectos secundarios (Sagas).
- **Redux Saga**: Se utiliza para manejar operaciones asíncronas complejas, como la persistencia dual (primero intenta en la API, si falla, usa `localStorage`).
- **Shadcn UI + Motion**: Para garantizar una interfaz premium con animaciones fluidas y micro-interacciones.

---

## 🛠️ Sección de Funciones y API

### Redux Actions (Favorites Feature)

Ubicación: `src/features/favorites/store/favoritesSlice.ts`

| Función                 | Parámetros             | Retorno  | Descripción                                              |
| :---------------------- | :--------------------- | :------- | :------------------------------------------------------- |
| `fetchFavoritesRequest` | `void`                 | `Action` | Dispara el Saga para obtener favoritos desde el backend. |
| `addFavoriteRequest`    | `character: Character` | `Action` | Inicia el proceso de agregar un personaje a favoritos.   |
| `removeFavoriteRequest` | `id: number \| string` | `Action` | Inicia el proceso de eliminación por ID.                 |
| `fetchFavoritesSuccess` | `items: Character[]`   | `Action` | Actualiza el store con la lista recibida.                |
| `favoritesFailure`      | `error: string`        | `Action` | Registra el error en el estado global.                   |

### API Routes (Proxy)

Ubicación: `src/app/api/favorites/`

- **GET `/api/favorites`**: Retorna la lista completa de personajes favoritos desde el backend local.
- **POST `/api/favorites`**: Recibe un `Character` en el body y lo guarda en `db.json`.
- **DELETE `/api/favorites/[id]`**: Elimina un personaje específico del backend local.

---

## 🌐 Consejos de Despliegue

### 1. Variables de Envío (Vercel/Netlify)

Asegúrate de configurar las variables de entorno en tu plataforma de hosting (Vercel, Netlify, etc.):

- `NEXT_PUBLIC_API_URL`: La URL base de la Rick and Morty API (normalmente `https://rickandmortyapi.com/api`).

### 2. Backend en Producción

Dado que `json-server` es una herramienta de desarrollo, para producción se recomienda:

- **Opción A**: Migrar el backend a un CMS sin cabeza (Contentful, Strapi) o una base de datos real (Supabase, MongoDB).
- **Opción B**: Utilizar las API Routes de Next.js con un adaptador de base de datos para manejar la persistencia sin servidores externos.

### 3. Rendimiento

El proyecto ya utiliza Skeletons y carga diferida. Para el despliegue, Next.js optimizará automáticamente las imágenes y el JS. No olvides habilitar el cacheo de borde en Vercel para mejorar los tiempos de respuesta de la API.

---

## 🔮 Próximos Pasos

- [ ] **Filtros Avanzados**: Implementar búsqueda por especie y origen.
- [ ] **Modo Offline**: Mejorar la sincronización de `localStorage` cuando el servidor vuelve a estar en línea.
- [ ] **Tests de Integración**: Añadir pruebas con Cypress o Playwright para el flujo de favoritos.
- [ ] **Internacionalización**: Soportar múltiples idiomas (i18n).

---

Desarrollado con ❤️ por **David Raygoza Garcia**.
