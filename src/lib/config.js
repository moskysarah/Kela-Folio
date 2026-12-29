export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';

export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';

export const DEMO = !SUPABASE_URL || !SUPABASE_KEY;

export const CHAT_AI = !DEMO && import.meta.env.VITE_CHAT_AI === 'true';

export const HASH_ROUTER = import.meta.env.VITE_HASH_ROUTER === 'true';
