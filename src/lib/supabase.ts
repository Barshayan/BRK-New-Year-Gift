import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kvonmyrhsrrdxdrlopwj.supabase.co'; 
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2b25teXJoc3JyZHhkcmxvcHdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY4NTI0NDQsImV4cCI6MjA4MjQyODQ0NH0.AWWc3I6uxCPvpSf3cfd_WUXklxeTzU7z7P2jQeTIAIs'; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
