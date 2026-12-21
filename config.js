// Podešavanje veze sa Supabase-om (vidi PODESAVANJE-ADMINA.md, korak 4).
// Oba podatka nalazite u Supabase: Project Settings → API (ili "Connect").
// Ključ ispod je JAVNI ključ (anon / publishable) – sme da stoji na sajtu.
// NIKADA ovde ne upisujte "service_role" ili "secret" ključ.
window.SITOVIN = {
  SUPABASE_URL: "",   // npr. "https://abcdefgh.supabase.co"
  SUPABASE_KEY: ""    // javni ključ
};
