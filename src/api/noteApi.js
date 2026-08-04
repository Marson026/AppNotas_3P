import { supabase } from '../lib/supabaseClient';

const TABLE_NAME = 'notes';
//comunicación con Supabase y define una función para convertir cada registro de la base de datos al formato utilizado dentro de React
const normalizeNote = (note) => ({
  id: note.id,
  title: note.title ?? '',
  content: note.content ?? '',
  category: note.category ?? 'General',
  favorite: Boolean(note.favorite),
  createdAt: note.created_at ?? new Date().toISOString(),
});
//prepara los datos de una nota antes de enviarlos a Supabase. Su objetivo es limpiar, completar y convertir los valores al formato esperado por la base de datos.
const buildPayload = (note) => ({
  title: note.title?.trim() ?? '',
  content: note.content?.trim() ?? '',
  category: note.category || 'General',
  favorite: Boolean(note.favorite),
});
//Esta función se encarga de comprobar si Supabase devolvió un error. y creo y lanza objeto error
const ensureResult = (error, fallbackMessage) => {
  if (error) {
    throw new Error(`${fallbackMessage} ${error.message}`.trim());
  }
};
// Obtiene las notas desde Supabase, verifica errores, las ordena por fecha y normaliza sus datos.
export const getNotes = async () => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .order('created_at', { ascending: false });

  ensureResult(error, 'No se pudieron cargar las notas.');

  return (data ?? []).map(normalizeNote);
};
//Esta función se encarga de crear una nueva nota en Supabase, comprobar que la operación haya sido exitosa y devolver la nota creada en el formato utilizado por React.
export const createNote = async (note) => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert(buildPayload(note))
    .select('*')
    .single();

  ensureResult(error, 'No se pudo crear la nota.');

  return normalizeNote(data);
};
//Esta función se encarga de actualizar una nota existente en Supabase, utilizando su identificador.
export const updateNote = async (id, note) => {
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update(buildPayload(note))
    .eq('id', id)
    .select('*')
    .single();

  ensureResult(error, 'No se pudo actualizar la nota.');

  return normalizeNote(data);
};

//Esta función se encarga de eliminar una nota específica de Supabase utilizando su identificador.
export const deleteNote = async (id) => {
  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id);

  ensureResult(error, 'No se pudo eliminar la nota.');

  return id;
};
