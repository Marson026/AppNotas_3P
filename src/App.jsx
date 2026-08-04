import { createBrowserRouter, useLoaderData } from 'react-router';
import { RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import Spinner from './components/Spinner';
import { getNotes } from './api/noteApi';
import { NoteProvider } from './context/NoteContext';
import RouteErrorPage from './pages/RouteErrorPage';
// Recibe las notas cargadas por la ruta, las entrega a NoteProvider y muestra el diseño principal.
const RootRoute = () => {
  const initialNotes = useLoaderData();

  return (
    <NoteProvider initialNotes={initialNotes}>
      <Layout />
    </NoteProvider>
  );
};
//Esta función se encarga de cargar dinámicamente el archivo de una ruta y entregar su componente principal a React Router.
const loadRouteModule = async (routeImport) => {
  const routeModule = await routeImport();

  return {
    Component: routeModule.default,
  };
};
// Configura la ruta principal, carga las notas y define las páginas internas con carga diferida.
const router = createBrowserRouter([
  {
    path: '/',
    loader: getNotes,
    Component: RootRoute,
    ErrorBoundary: RouteErrorPage,
    children: [
      {
        index: true,
        lazy: () => loadRouteModule(() => import('./pages/HomePage')),
      },
      {
        path: 'note/:id',
        lazy: () => loadRouteModule(() => import('./pages/NoteDetailPage')),
      },
      {
        path: 'create',
        lazy: () => loadRouteModule(() => import('./pages/CreateNotePage')),
      },
      {
        path: 'edit/:id',
        lazy: () => loadRouteModule(() => import('./pages/EditNotePage')),
      },
      {
        path: '*',
        lazy: () => loadRouteModule(() => import('./pages/NotFoundPage')),
      },
    ],
  },
]);
// Activa React Router, utiliza la configuración de rutas y muestra un indicador durante la carga inicial.
function App() {
  return <RouterProvider router={router} fallbackElement={<Spinner label="Cargando pagina..." />} />;
}

export default App;
