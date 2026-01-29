# gtp-app

Repositorio monorepo con dos aplicaciones:

- **api-gpt**: API en NestJS que expone endpoints para tareas con OpenAI.
- **ui-gpt**: Frontend en React + Vite + Tailwind que consume la API.

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm

## Estructura

```
/gtp-app
  /api-gpt   # Backend (NestJS)
  /ui-gpt    # Frontend (React + Vite)
```

## Instalacion rapida

### Backend (API)

```
cd api-gpt
npm install
```

Copia el archivo de entorno y completa tus variables:

```
cp .env.template .env
```

Luego inicia el servidor:

```
npm run start:dev
```

El API quedara disponible en `http://localhost:3000` (o el `PORT` configurado).

### Frontend (UI)

```
cd ui-gpt
npm install
```

Crea un archivo `.env` con las URLs de tus APIs:

```
VITE_GPT_API=http://localhost:3000/gpt
VITE_ASSISTANT_API=http://localhost:3000/assistant
```

Inicia la app:

```
npm run dev
```

Vite levantara el sitio en `http://localhost:5173` (por defecto).

## Scripts utiles

### api-gpt

- `npm run start:dev`: servidor en modo desarrollo.
- `npm run build`: build de produccion.
- `npm run start:prod`: ejecutar build.
- `npm run test`: ejecutar tests.

### ui-gpt

- `npm run dev`: servidor de desarrollo.
- `npm run build`: build de produccion.
- `npm run preview`: previsualizacion del build.
- `npm run lint`: lint del proyecto.

## Documentacion adicional

- Backend: ver `api-gpt/README.md`.
- Frontend: ver `ui-gpt/README.md`.
