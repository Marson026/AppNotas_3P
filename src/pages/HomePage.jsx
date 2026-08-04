import { useDeferredValue, useState } from 'react';
import { useNotes } from '../context/NoteContext';
import NoteCard from '../components/NoteCard';
import Spinner from '../components/Spinner';
import { CATEGORIES } from '../constants/categories';

const HomePage = () => {
  const { notes, loading, error, isMutating, retry } = useNotes();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const normalizedSearchTerm = deferredSearchTerm.trim().toLowerCase();

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(normalizedSearchTerm) ||
      note.content.toLowerCase().includes(normalizedSearchTerm);
    const matchesFavorite = showFavorites ? note.favorite === true : true;
    const matchesCategory = selectedCategory ? note.category === selectedCategory : true;

    return matchesSearch && matchesFavorite && matchesCategory;
  });

  if (loading) {
    return <Spinner label="Cargando notas..." />;
  }

  if (error) {
    return (
      <div className="error-message">
        <p style={{ marginBottom: '1rem' }}>No se pudieron cargar las notas.</p>
        <p style={{ marginBottom: '1rem', opacity: 0.8 }}>{error}</p>
        <button type="button" className="btn btn-secondary" onClick={() => void retry()}>
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="home-header">
        <h2>
          <i className="fas fa-list-ul" style={{ marginRight: '0.5rem', color: '#f093fb' }}></i>
          Todas las notas
        </h2>
        <span className="badge-count">
          <i className="fas fa-hashtag" style={{ marginRight: '0.3rem', fontSize: '0.8rem' }}></i>
          {filteredNotes.length} {filteredNotes.length === 1 ? 'nota' : 'notas'}
        </span>
      </div>

      {isMutating ? (
        <div
          style={{
            marginBottom: '1rem',
            padding: '0.7rem 1rem',
            borderRadius: '16px',
            background: 'rgba(132,250,176,0.1)',
            border: '1px solid rgba(132,250,176,0.2)',
            color: '#c9ffd8',
            fontSize: '0.92rem',
          }}
        >
          Sincronizando cambios con Supabase...
        </div>
      ) : null}

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
          <i
            className="fas fa-search"
            style={{
              position: 'absolute',
              left: '15px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'rgba(255,255,255,0.4)',
            }}
          ></i>
          <input
            type="text"
            placeholder="Buscar notas..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            style={{
              width: '100%',
              padding: '0.7rem 1rem 0.7rem 2.8rem',
              borderRadius: '40px',
              border: '2px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.06)',
              color: '#fff',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.3s',
            }}
            onFocus={(event) => {
              event.target.style.borderColor = '#f5576c';
            }}
            onBlur={(event) => {
              event.target.style.borderColor = 'rgba(255,255,255,0.1)';
            }}
          />
        </div>

        <button
          onClick={() => setShowFavorites(!showFavorites)}
          style={{
            padding: '0.7rem 1.5rem',
            borderRadius: '40px',
            border: 'none',
            background: showFavorites ? '#f5576c' : 'rgba(255,255,255,0.08)',
            color: '#fff',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <i className={`fas fa-heart ${showFavorites ? '' : 'fa-regular'}`}></i>
          {showFavorites ? 'Mostrando favoritos' : 'Ver favoritos'}
        </button>

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          style={{
            padding: '0.7rem 1.5rem',
            borderRadius: '40px',
            border: '2px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.06)',
            color: '#fff',
            fontSize: '0.95rem',
            outline: 'none',
            cursor: 'pointer',
            minWidth: '200px',
          }}
        >
          <option value="" style={{ background: '#1a002e' }}>
            Todas las categorias
          </option>
          {CATEGORIES.map((category) => (
            <option key={category.value} value={category.value} style={{ background: '#1a002e' }}>
              {category.value}
            </option>
          ))}
        </select>
      </div>

      {filteredNotes.length === 0 ? (
        <div className="empty-state">
          <p>
            <i
              className="fas fa-inbox"
              style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem', color: '#f093fb' }}
            ></i>
            No hay notas que coincidan
          </p>
          <p className="sub">Prueba con otros filtros o crea una nueva nota.</p>
        </div>
      ) : (
        <div className="note-grid">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
