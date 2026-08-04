import { Link } from 'react-router-dom';
import { useRouteError } from 'react-router';

const RouteErrorPage = () => {
  const routeError = useRouteError();
  const errorMessage =
    routeError instanceof Error
      ? routeError.message
      : 'Ocurrio un error inesperado al cargar esta ruta.';

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="error-message" style={{ textAlign: 'center' }}>
        <p style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>No pudimos abrir esta vista.</p>
        <p style={{ marginBottom: '1.5rem', opacity: 0.85 }}>{errorMessage}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reintentar
          </button>
          <Link to="/" className="btn btn-secondary">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RouteErrorPage;
