import { createClient } from '@supabase/supabase-js';
//crear la conexión entre nuestra aplicación y la base de datos

//supabaseUrl guarda la dirección del proyecto de Supabase.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

//Esta condición verifica que la URL y la clave de Supabase estén disponibles.
if (!supabaseUrl || !supabaseKey) {
  throw new Error('Faltan las variables de entorno de Supabase.');
}

//Si falta la URL o la clave, throw new Error detiene la ejecución
export const supabase = createClient(supabaseUrl, supabaseKey);
