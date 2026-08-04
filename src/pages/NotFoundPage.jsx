import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="empty-state">
      <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</p>
      <p>No encontramos la pagina que buscas.</p>
      <p className="sub" style={{ marginBottom: '1.5rem' }}>
        Revisa la direccion o vuelve al listado principal de notas.
      </p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </div>
  );
};

export default NotFoundPage;
