import { Outlet, Link } from 'react-router-dom';
import { useNavigation } from 'react-router';
import { APP_NAME, AUTHORS } from '../constants/appInfo';

const Layout = () => {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== 'idle';

  return (
    <div>
      <nav className="app-nav">
        <div className="nav-container">
          {/* Logo + Nombre de la app (más grande) */}
          <div className="nav-logo" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.8rem',
            fontSize: '2rem'  // Tamaño del texto del nombre
          }}>
            <img 
              src="/logo.png" 
              alt={APP_NAME} 
              style={{ 
                height: '70px',      // Logo más grande 🔥
                width: 'auto',
                filter: 'drop-shadow(0 0 20px rgba(245,87,108,0.4))', // Efecto neón
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
            <span style={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: '800'
            }}>
              {APP_NAME}
            </span>
          </div>

          {/* Navegación */}
          <div className="nav-links">
            <Link to="/">
              <i className="fas fa-home"></i> Inicio
            </Link>
            <Link to="/create" className="btn-primary-nav">
              <i className="fas fa-plus"></i> Nueva Nota
            </Link>
          </div>
        </div>

        {/* Barra de autores (debajo de la navegación) */}
        <div style={{
          textAlign: 'center',
          padding: '0.5rem 1rem',
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.6)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1.5rem',
          flexWrap: 'wrap',
          background: 'rgba(0,0,0,0.25)',
          backdropFilter: 'blur(10px)'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <i className="fas fa-users" style={{ color: '#f093fb' }}></i> 
            <span style={{ fontWeight: 'bold' }}>Creado por:</span>
          </span>
          {AUTHORS.map((author, index) => (
            <span key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <i className="fas fa-user" style={{ fontSize: '0.8rem', color: '#f5576c' }}></i>
              <span style={{ 
                background: 'rgba(255,255,255,0.05)',
                padding: '0.1rem 0.6rem',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                {author}
              </span>
            </span>
          ))}
        </div>
        {isNavigating ? (
          <div
            style={{
              textAlign: 'center',
              padding: '0.45rem 1rem',
              fontSize: '0.85rem',
              color: '#f9d423',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(249,212,35,0.08)',
            }}
          >
            Cambiando de vista...
          </div>
        ) : null}
      </nav>

      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
