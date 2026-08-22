import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Esto nos dirá en la consola si las variables están vacías
console.log("DEBUG - URL detectada:", supabaseUrl);
console.log("DEBUG - KEY detectada:", supabaseAnonKey);

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Faltan las variables en .env.local. Revisa que el archivo esté en la raíz.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);