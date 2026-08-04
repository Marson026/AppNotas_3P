import { Link } from 'react-router-dom';
import { useNotes } from '../context/NoteContext';
import { CATEGORIES } from '../constants/categories';
//NoteCard es un componente reutilizable que recibe una nota mediante propiedades y muestra su información dentro de una tarjeta.
//Esta línea obtiene desde NoteContext las funciones necesarias para eliminar una nota y marcarla o quitarla de favoritos.
const NoteCard = ({ note }) => {
  const { removeNote, toggleFavorite } = useNotes();
//window.confirm pregunta al usuario si realmente desea eliminar la nota para evitar eliminaciones accidentales.
  const handleDelete = () => {
    if (window.confirm('Eliminar esta nota?')) {
      void removeNote(note.id).catch(() => {});
    }
  };
//Esta parte busca dentro de CATEGORIES la categoría correspondiente a la nota.
  const category =
    CATEGORIES.find((currentCategory) => currentCategory.value === note.category) || CATEGORIES[6];
  const { icon, color } = category;

  return (
    <div
      className="note-card"
      style={{
        opacity: note.pending ? 0.72 : 1,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 className="note-title">
          <i className="fas fa-pen" style={{ fontSize: '0.9rem', color: '#f093fb', marginRight: '0.5rem' }}></i>
          {note.title}
        </h3>
        <button
          onClick={() => {
            void toggleFavorite(note.id).catch(() => {});
          }}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.3rem',
            color: note.favorite ? '#f5576c' : 'rgba(255,255,255,0.3)',
            transition: 'color 0.3s, transform 0.2s',
            padding: '0.2rem',
          }}
          onMouseEnter={(event) => {
            event.target.style.transform = 'scale(1.2)';
          }}
          onMouseLeave={(event) => {
            event.target.style.transform = 'scale(1)';
          }}
          title={note.favorite ? 'Quitar de favoritos' : 'Anadir a favoritos'}
        >
          <i className={`fas fa-heart ${note.favorite ? '' : 'fa-regular'}`}></i>
        </button>
      </div>

      <div style={{ marginBottom: '0.8rem' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.2rem 0.8rem',
            borderRadius: '40px',
            fontSize: '0.7rem',
            fontWeight: 'bold',
            background: color,
            color: '#1a002e',
            letterSpacing: '0.03em',
            textTransform: 'uppercase',
            boxShadow: `0 0 20px ${color}40`,
          }}
        >
          <i className={`fas ${icon}`}></i> {note.category}
        </span>
      </div>

      <p className="note-content-preview">{note.content}</p>
      {note.pending ? (
        <div
          style={{
            marginBottom: '0.8rem',
            fontSize: '0.8rem',
            color: '#f9d423',
          }}
        >
          Sincronizando...
        </div>
      ) : null}
      <div className="note-footer">
        <span className="note-date">
          <i className="far fa-calendar-alt" style={{ marginRight: '0.3rem' }}></i>
          {new Date(note.createdAt).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </span>
        <div className="note-actions">
          <Link to={`/note/${note.id}`} title="Ver">
            <i className="fas fa-eye"></i>
          </Link>
          <Link to={`/edit/${note.id}`} title="Editar">
            <i className="fas fa-edit"></i>
          </Link>
          <button onClick={handleDelete} title="Eliminar">
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
