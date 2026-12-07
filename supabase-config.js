
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';

const SUPABASE_URL = 'https://ixaxvcinbbbqriylqcvi.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml4YXh2Y2luYmJicXJpeWxxY3ZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE4MTI1OTgsImV4cCI6MjEwNzM4ODU5OH0._u3etS_EvChQfFYF3YIeXriB2AM1h7sxCw28FDjZTas';

const REMEMBER_DEVICE_KEY = 'mgm-portal-remember-device';
function shouldRememberDevice() {
  try {
    const choice = localStorage.getItem(REMEMBER_DEVICE_KEY);
    if (choice !== null) return choice !== 'false';
  } catch { }
  try { return sessionStorage.getItem(REMEMBER_DEVICE_KEY) !== 'false'; }
  catch { return true; }
}


const authStorage = {
  getItem(key) {
    try { return shouldRememberDevice() ? localStorage.getItem(key) : sessionStorage.getItem(key); }
    catch { return null; }
  },
  setItem(key, value) {
    if (shouldRememberDevice()) {
      localStorage.setItem(key, value);
      try { sessionStorage.removeItem(key); } catch {  }
    } else {
      sessionStorage.setItem(key, value);
      try { localStorage.removeItem(key); } catch {}
    }
  },
  removeItem(key) {
    try { localStorage.removeItem(key); } catch { }
    try { sessionStorage.removeItem(key); } catch {  }
  }
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON, {
  auth: {
    persistSession: true,       
    autoRefreshToken: true,      
    detectSessionInUrl: true,   
    storageKey: 'mgm-portal-auth',
    storage: authStorage
  }
});


export function createStaffClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storageKey: 'mgm-academic-staff-auth'
    }
  });
}
