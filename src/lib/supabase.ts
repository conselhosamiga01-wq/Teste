import { createClient } from '@supabase/supabase-js';

// Certifique-se de que estas variáveis de ambiente estejam definidas no seu .env file ou ambiente
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Supabase environment variables VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY must be set.");
}

// Usando as chaves do seu projeto Supabase
// Project ID: vzwamgriszksacxiegls
// Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ6d2FtZ3Jpc3prc2FjeGllZ2xzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MDcwNzYsImV4cCI6MjA3OTE4MzA3Nn0.nj9H1UrRK7jTogZ2agTeaoiRiTM4wjywCP8UDvHI5d4

export const supabase = createClient(
  supabaseUrl || "https://vzwamgriszksacxiegls.supabase.co", 
  supabaseAnonKey || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ6d2FtZ3Jpc3prc2FjeGllZ2xzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MDcwNzYsImV4cCI6MjA3OTE4MzA3Nn0.nj9H1UrRK7jTogZ2agTeaoiRiTM4wjywCP8UDvHI5d4"
);