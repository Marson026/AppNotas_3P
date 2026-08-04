import { useParams, Link } from 'react-router-dom';
import { useNotes } from '../context/NoteContext';
import Spinner from '../components/Spinner';

const NoteDetailPage = () => {
  const { id } = useParams();
  const { notes, loading } = useNotes();
  const note = notes.find((currentNote) => String(currentNote.id) === String(id));

  if (loading) {
    return <Spinner label="Cargando detalle..." />;
  }

  if (!note) {
    return (
      <div className="error-message">
        <i className="fas fa-exclamation-triangle" style={{ marginRight: '0.5rem' }}></i>
        Nota no encontrada
      </div>
    );
  }

  return (
    <div className="note-detail">
      <h2>
        <i className="fas fa-sticky-note" style={{ color: '#f093fb', marginRight: '0.5rem' }}></i>
        {note.title}
      </h2>
      <span className="meta">
        <i className="far fa-calendar-alt" style={{ marginRight: '0.3rem' }}></i>
        {new Date(note.createdAt).toLocaleDateString('es-ES', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </span>
      <div className="content">{note.content}</div>
      <div className="detail-actions">
        <Link to="/" className="btn btn-secondary">
          <i className="fas fa-arrow-left"></i> Volver
        </Link>
        <Link to={`/edit/${note.id}`} className="btn btn-primary">
          <i className="fas fa-edit"></i> Editar nota
        </Link>
      </div>
    </div>
  );
};

export default NoteDetailPage;
