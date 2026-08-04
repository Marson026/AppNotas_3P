import { startTransition } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useNotes } from '../context/NoteContext';
import NoteForm from '../components/NoteForm';
import Spinner from '../components/Spinner';

const EditNotePage = () => {
  const { id } = useParams();
  const { notes, editNote, loading } = useNotes();
  const navigate = useNavigate();
  const note = notes.find((currentNote) => String(currentNote.id) === String(id));

  if (loading) {
    return <Spinner label="Cargando nota..." />;
  }

  if (!note) {
    return (
      <div className="error-message">
        <i className="fas fa-exclamation-triangle" style={{ marginRight: '0.5rem' }}></i>
        Nota no encontrada
      </div>
    );
  }

  const handleSubmit = async (updatedNote) => {
    await editNote(id, {
      ...note,
      ...updatedNote,
      createdAt: note.createdAt,
      favorite: note.favorite,
    });
    startTransition(() => {
      navigate('/');
    });
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#ffffff', fontWeight: 800 }}>
        <i className="fas fa-edit" style={{ color: '#f093fb', marginRight: '0.5rem' }}></i>
        Editar nota
      </h2>
      <NoteForm
        key={note.id}
        initialData={{
          title: note.title,
          content: note.content,
          category: note.category,
        }}
        onSubmit={handleSubmit}
        buttonLabel="Actualizar Nota"
      />
    </div>
  );
};

export default EditNotePage;
