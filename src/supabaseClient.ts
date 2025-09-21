import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://grgsaldfcotncmkoxjsc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdyZ3NhbGRmY290bmNta294anNjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4MDUxODcsImV4cCI6MjA3MzM4MTE4N30.4zhG_hzSOYBSuMNWE_zD4pStIhN9kfEiqWvFmOssST0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
