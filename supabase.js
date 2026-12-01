import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    const message = "Missing Supabase configuration.";
    document.getElementById("auth-status").textContent = message;
    throw new Error(message);
}

export const supabase = createClient(supabaseUrl, supabaseKey);