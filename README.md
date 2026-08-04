# Notas Pro

Notas Pro es una aplicacion web de notas desarrollada con React 19, Vite y Supabase. El proyecto permite crear, consultar, editar, eliminar, buscar y organizar notas personales mediante categorias y favoritos.

La aplicacion fue pensada como una tarea practica para trabajar conceptos modernos de React, manejo de estado, rutas, formularios, comunicacion con una base de datos externa y actualizaciones optimistas en la interfaz.

## Descripcion de la Tarea

El objetivo principal de la tarea es construir una aplicacion funcional de notas que no dependa de datos estaticos ni de almacenamiento local, sino de una fuente real en la nube usando Supabase.

La tarea consiste en:

- Crear una interfaz para administrar notas.
- Conectar React con una tabla `notes` en Supabase.
- Implementar operaciones CRUD: crear, leer, actualizar y eliminar notas.
- Permitir que el usuario filtre notas por busqueda, categoria y favoritos.
- Usar rutas para separar las vistas principales de la aplicacion.
- Manejar estados de carga, errores y sincronizacion.
- Aplicar actualizaciones optimistas para que la interfaz responda rapido mientras Supabase confirma los cambios.

## Proposito del Proyecto

Este proyecto sirve como una practica completa de una app frontend moderna. No solo muestra componentes visuales, tambien integra una API externa, administra estado global y organiza el codigo en capas claras.

La app puede usarse como base para:

- Un gestor personal de apuntes.
- Una libreta digital por categorias.
- Una practica de React con Supabase.
- Un proyecto academico sobre CRUD, rutas y estado global.
- Una base inicial para una app de productividad mas grande.

## Funcionalidades Principales

- Crear notas con titulo, contenido y categoria.
- Ver todas las notas registradas.
- Consultar el detalle de una nota individual.
- Editar notas existentes.
- Eliminar notas con confirmacion previa.
- Marcar y desmarcar notas como favoritas.
- Buscar notas por titulo o contenido.
- Filtrar notas por categoria.
- Mostrar solo notas favoritas.
- Mostrar cantidad de notas filtradas.
- Sincronizar cambios con Supabase.
- Mostrar mensajes de carga, error y reintento.

## Flujo de Uso

1. El usuario abre la aplicacion y se cargan las notas desde Supabase.
2. En la pantalla principal puede ver todas las notas disponibles.
3. Puede usar la barra de busqueda para encontrar notas por titulo o contenido.
4. Puede filtrar por categoria o mostrar solamente favoritas.
5. Desde cada tarjeta puede ver, editar, eliminar o marcar una nota como favorita.
6. Al crear o editar una nota, la app guarda los datos en Supabase.
7. Si ocurre un error, la interfaz muestra un mensaje y permite reintentar cuando aplica.

## Tecnologias Utilizadas

| Tecnologia | Uso en el proyecto |
| --- | --- |
| React 19 | Construccion de la interfaz y componentes |
| Vite | Entorno de desarrollo y build |
| Supabase | Base de datos y persistencia de notas |
| React Router | Navegacion entre paginas |
| ESLint | Revision de calidad del codigo |
| CSS | Estilos globales de la aplicacion |

## Conceptos de React Aplicados

El proyecto incluye varios conceptos importantes de React moderno:

- Componentes reutilizables.
- Estado local con `useState`.
- Estado global mediante Context API.
- Formularios con `useActionState`.
- Estado de envio con `useFormStatus`.
- Busqueda optimizada con `useDeferredValue`.
- Transiciones con `startTransition` y `useTransition`.
- Actualizaciones optimistas con `useOptimistic`.
- Carga diferida de paginas con rutas `lazy`.
- Manejo de errores con boundaries y paginas de error.

## Rutas de la Aplicacion

| Ruta | Vista |
| --- | --- |
| `/` | Lista principal de notas |
| `/create` | Formulario para crear una nota |
| `/note/:id` | Detalle de una nota |
| `/edit/:id` | Formulario para editar una nota |
| `*` | Pagina para rutas no encontradas |

## Categorias Disponibles

La aplicacion permite clasificar notas en estas categorias:

- Estudio
- Personal
- Trabajo
- Recetas
- Ideas
- Creativo
- General

Cada categoria tiene un icono y color asociado para facilitar la identificacion visual dentro de las tarjetas.

## Estructura del Proyecto

```txt
src/
  api/
    noteApi.js              # Operaciones con Supabase
  components/
    AppErrorBoundary.jsx    # Manejo de errores globales
    Layout.jsx              # Estructura general de la app
    NoteCard.jsx            # Tarjeta individual de nota
    NoteForm.jsx            # Formulario para crear y editar
    Spinner.jsx             # Indicador de carga
  constants/
    appInfo.js              # Informacion general de la app
    categories.js           # Categorias disponibles
  context/
    NoteContext.jsx         # Estado global y acciones de notas
  lib/
    supabaseClient.js       # Cliente de Supabase
  pages/
    HomePage.jsx            # Listado, filtros y busqueda
    CreateNotePage.jsx      # Creacion de notas
    EditNotePage.jsx        # Edicion de notas
    NoteDetailPage.jsx      # Vista de detalle
    NotFoundPage.jsx        # Ruta no encontrada
    RouteErrorPage.jsx      # Error de ruta
  styles/
    global.css              # Estilos principales
```

## Requisitos

Antes de ejecutar el proyecto necesitas:

- Node.js 20 o superior.
- Un proyecto de Supabase.
- Una tabla `notes` configurada en Supabase.
- Las variables de entorno de Supabase.

## Variables de Entorno

Crea un archivo `.env.local` en la raiz del proyecto con estos valores:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Estas variables permiten que la aplicacion se conecte con el proyecto de Supabase.

## Tabla Esperada en Supabase

La app espera una tabla llamada `notes` con columnas equivalentes a:

| Columna | Descripcion |
| --- | --- |
| `id` | Identificador unico de la nota |
| `title` | Titulo de la nota |
| `content` | Contenido principal |
| `category` | Categoria asignada |
| `favorite` | Indica si la nota esta marcada como favorita |
| `created_at` | Fecha de creacion del registro |

## Operaciones con Supabase

El archivo `src/api/noteApi.js` centraliza la comunicacion con Supabase:

- `getNotes`: obtiene las notas y las ordena por fecha.
- `createNote`: crea una nueva nota.
- `updateNote`: actualiza una nota existente.
- `deleteNote`: elimina una nota por su identificador.

Tambien normaliza los datos para que la app trabaje con `createdAt`, mientras Supabase utiliza `created_at`.

## Estado Global

El archivo `src/context/NoteContext.jsx` administra:

- Lista de notas.
- Estado de carga.
- Mensajes de error.
- Creacion de notas.
- Edicion de notas.
- Eliminacion de notas.
- Cambio de favorito.
- Reintento de carga.
- Actualizaciones optimistas.

Esto permite que las paginas y componentes compartan la misma informacion sin duplicar logica.

## Scripts Disponibles

Ejecuta los comandos desde la raiz del proyecto:

| Comando | Accion |
| --- | --- |
| `npm run dev` | Inicia el entorno de desarrollo |
| `npm run build` | Genera la version de produccion |
| `npm run preview` | Previsualiza el build |
| `npm run lint` | Revisa el codigo con ESLint |

## Como Ejecutar el Proyecto

1. Instala las dependencias:

```bash
npm install
```

2. Configura el archivo `.env.local` con tus credenciales de Supabase.

3. Inicia el entorno de desarrollo:

```bash
npm run dev
```

4. Abre la URL local que muestra Vite en la terminal.

## Estado Actual

- La persistencia local con `json-server` fue retirada.
- La fuente de datos actual es Supabase.
- El router carga paginas de forma diferida.
- El estado de notas usa actualizaciones optimistas.
- La aplicacion ya cuenta con vistas para listar, crear, editar y consultar notas.
- El listado incluye busqueda, filtro por categoria y filtro de favoritos.

## Posibles Mejoras Futuras

- Agregar autenticacion de usuarios con Supabase Auth.
- Asociar notas a cada usuario autenticado.
- Agregar etiquetas multiples por nota.
- Incorporar ordenamiento por fecha, titulo o categoria.
- Agregar modo oscuro/claro configurable.
- Permitir adjuntar imagenes o archivos.
- Agregar pruebas automatizadas para componentes y contexto.
