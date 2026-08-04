import {
  createContext,
  startTransition,
  useContext,
  useOptimistic,
  useState,
  useTransition,
} from 'react';
import * as noteApi from '../api/noteApi';

//Es el espacio donde se comparte la información
const NoteContext = createContext();

// Crea una nota temporal con valores normalizados para mostrarla mientras Supabase confirma su creación.
const buildOptimisticNote = (note) => ({
  id: note.id ?? `optimistic-${crypto.randomUUID()}`,
  title: note.title?.trim() ?? '',
  content: note.content?.trim() ?? '',
  category: note.category || 'General',
  favorite: Boolean(note.favorite),
  createdAt: note.createdAt ?? new Date().toISOString(),
  pending: true,
});

//Es la función utilizada para aplicar un cambio provisional.
const applyOptimisticChange = (currentNotes, action) => {
  switch (action.type) {
    case 'create':
      return [action.note, ...currentNotes];
    case 'update':
      return currentNotes.map((note) =>
        note.id === action.id
          ? {
              ...note,
              ...action.changes,
              pending: true,
            }
          : note,
      );
    case 'delete':
      return currentNotes.filter((note) => note.id !== action.id);
    default:
      return currentNotes;
  }
};

//Es el componente que administra las notas y ofrece las funciones.
export const NoteProvider = ({ children, initialNotes = [] }) => {
  const [notes, setNotes] = useState(initialNotes);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isMutating, startMutationTransition] = useTransition();
  const [optimisticNotes, queueOptimisticUpdate] = useOptimistic(notes, applyOptimisticChange);

  // Confirma la actualización de las notas y limpia cualquier error anterior.
  const commitNotes = (updater) => {
    startTransition(() => {
      setNotes(updater);
      setError(null);
    });
  };

  // Guarda el mensaje de una operación fallida y devuelve un nuevo error conservando la causa original.
  const rejectMutation = (fallbackMessage, error) => {
    const nextError = error.message || fallbackMessage;

    startTransition(() => {
      setError(nextError);
    });

    return new Error(nextError, { cause: error });
  };

// Ejecuta una mutación optimista, confirma el resultado de Supabase o administra el error si la operación falla.
  const runOptimisticMutation = (optimisticAction, request, commit, fallbackMessage) => {
    setError(null);

    return new Promise((resolve, reject) => {
      startMutationTransition(async () => {
        if (optimisticAction) {
          queueOptimisticUpdate(optimisticAction);
        }

        try {
          const result = await request();
          commitNotes((currentNotes) => commit(currentNotes, result));
          resolve(result);
        } catch (error) {
          reject(rejectMutation(fallbackMessage, error));
        }
      });
    });
  };
// Carga las notas desde Supabase, actualiza el estado y administra los estados de carga y error.
  const fetchNotes = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await noteApi.getNotes();
      commitNotes(() => data);
      return data;
    } catch (error) {
      const nextError = error.message || 'No se pudieron cargar las notas.';

      startTransition(() => {
        setError(nextError);
      });

      throw new Error(nextError, { cause: error });
    } finally {
      startTransition(() => {
        setLoading(false);
      });
    }
  };

//addNote permite crear una nota.
  const addNote = async (newNote) => {
    const optimisticNote = buildOptimisticNote(newNote);

    return runOptimisticMutation(
      {
        type: 'create',
        note: optimisticNote,
      },
      () => noteApi.createNote(newNote),
      (currentNotes, createdNote) => [createdNote, ...currentNotes],
      'No se pudo crear la nota.',
    );
  };

//editNote modifica una nota existente.
  const editNote = async (id, updatedNote) => {
    return runOptimisticMutation(
      {
        type: 'update',
        id,
        changes: buildOptimisticNote({
          ...updatedNote,
          id,
          createdAt: updatedNote.createdAt,
        }),
      },
      () => noteApi.updateNote(id, updatedNote),
      (currentNotes, savedNote) =>
        currentNotes.map((note) => (note.id === id ? savedNote : note)),
      'No se pudo actualizar la nota.',
    );
  };

//removeNote elimina una nota.
  const removeNote = async (id) => {
    return runOptimisticMutation(
      {
        type: 'delete',
        id,
      },
      () => noteApi.deleteNote(id),
      (currentNotes) => currentNotes.filter((note) => note.id !== id),
      'No se pudo eliminar la nota.',
    );
  };

//toggleFavorite cambia una nota entre favorita y no favorita.
  const toggleFavorite = async (id) => {
    const note = optimisticNotes.find((currentNote) => currentNote.id === id);

    if (!note) {
      return null;
    }

    const nextFavoriteValue = !note.favorite;

    return runOptimisticMutation(
      {
        type: 'update',
        id,
        changes: {
          favorite: nextFavoriteValue,
        },
      },
      () =>
        noteApi.updateNote(id, {
          ...note,
          favorite: nextFavoriteValue,
        }),
      (currentNotes, savedNote) =>
        currentNotes.map((currentNote) => (currentNote.id === id ? savedNote : currentNote)),
      'No se pudo actualizar el favorito.',
    );
  };
//value contiene todos los datos y funciones que serán compartidos mediante el contexto. Los componentes pueden acceder a esta información utilizando el hook useNotes.
  const value = {
    notes: optimisticNotes,
    loading,
    error,
    isMutating,
    retry: fetchNotes,
    addNote,
    editNote,
    removeNote,
    toggleFavorite,
  };

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
};

// Es un hook // Permite acceder a las notas y funciones del contexto, verificando que el componente esté dentro de NoteProvider.
export const useNotes = () => {
  const context = useContext(NoteContext);

  if (!context) {
    throw new Error('useNotes debe usarse dentro de NoteProvider');
  }

  return context;
};
