import { startTransition } from 'react';
import { useNavigate } from 'react-router-dom';
import { useNotes } from '../context/NoteContext';
import NoteForm from '../components/NoteForm';

const CreateNotePage = () => {
  const { addNote } = useNotes();
  const navigate = useNavigate();
  //La función es asíncrona porque debe esperar la respuesta de Supabase antes de cambiar de página.
//handleSubmit recibe los datos del formulario y coordina el guardado de la nueva nota.
  const handleSubmit = async (newNote) => {
    await addNote(newNote);
    startTransition(() => {
      navigate('/');
    });
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#ffffff', fontWeight: 800 }}>
        <i className="fas fa-pencil-alt" style={{ color: '#f093fb', marginRight: '0.5rem' }}></i>
        Crear nueva nota
      </h2>
      <NoteForm key="create-note" onSubmit={handleSubmit} buttonLabel="Crear Nota" />
    </div>
  );
};

export default CreateNotePage;
