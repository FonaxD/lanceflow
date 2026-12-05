const SUPABASE_URL = "https://saxawltgktmsgwypuiyu.supabase.co";
const SUPABASE_KEY = "sb_publishable_nMA8_fIjDEVZAU4es3HZNQ_TdfhGab-";

window.sb = null;
window.sbConfigError = "";
window.sbLoadPending = false;

const isProjectUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(SUPABASE_URL)
  && SUPABASE_URL !== "https://supabase.co";

function initializeSupabaseClient() {
  if (!isProjectUrl) {
    window.sbConfigError = "Укажите URL проекта Supabase в supabase.js.";
    window.sbLoadPending = false;
    return;
  }
  if (!window.supabase?.createClient) {
    window.sbLoadPending = true;
    return;
  }
  try {
    window.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    window.sbConfigError = "";
    window.sbLoadPending = false;
    window.dispatchEvent(new Event("lanceflow-supabase-ready"));
  } catch (error) {
    window.sbConfigError = "Не удалось инициализировать Supabase.";
    window.sbLoadPending = false;
    console.error("Could not initialize Supabase:", error);
    window.dispatchEvent(new Event("lanceflow-supabase-error"));
  }
}

const supabaseSdkScript = document.querySelector('script[src*="supabase-js"]');
if (supabaseSdkScript && !window.supabase?.createClient) {
  supabaseSdkScript.addEventListener("load", initializeSupabaseClient, { once: true });
  supabaseSdkScript.addEventListener("error", () => {
    window.sbLoadPending = false;
    window.sbConfigError = "Не удалось загрузить библиотеку Supabase JS.";
    window.dispatchEvent(new Event("lanceflow-supabase-error"));
  }, { once: true });
  window.setTimeout(() => {
    if (window.sbLoadPending && !window.supabase?.createClient) {
      window.sbLoadPending = false;
      window.sbConfigError = "Не удалось загрузить библиотеку Supabase JS.";
      window.dispatchEvent(new Event("lanceflow-supabase-error"));
    }
  }, 10000);
} else {
  initializeSupabaseClient();
}
