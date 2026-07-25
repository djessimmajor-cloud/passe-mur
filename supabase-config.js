// Configuration partagée du client Supabase pour le site Passe-Mur
const SUPABASE_URL = "https://lsslmmchqvajpmehmmxq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxzc2xtbWNocXZhanBtZWhtbXhxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5MTAyNTcsImV4cCI6MjEwMDQ4NjI1N30.afmeFhm7vd50zUYKOdt_r_yXQSUkmb1ZjMk_c0qdlgg";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

if (!sessionStorage.getItem('passe-mur-visit-logged')) {
  sessionStorage.setItem('passe-mur-visit-logged', '1');
  supabaseClient.from('site_visits').insert({}).then(() => {});
}
