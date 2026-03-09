// ==========================================
// K-DEV | AMBIENTE DE CONFIGURAÇÃO (SPCK)
// ==========================================

window.ENV = {
  // Credenciais do Supabase
  SUPABASE_URL: "https://qpuwacxpxlnzowfcyomg.supabase.co",
  SUPABASE_KEY: "sb_publishable_UBDMxVfXod1V00_YIf1m7w_Y1GMdUNN",
  
  // Credenciais Públicas do Discord
  DISCORD_CLIENT_ID: "1480016655043264636",

  // ⚠️ ALERTA DE SEGURANÇA MÁXIMA ⚠️
  // No projeto Next.js, isso ficará no backend. Está comentado aqui para não vazar.
  // DISCORD_CLIENT_SECRET: "sKz_-cKRRSlv8ocRWDzX6a_0T3E7vB6j"
};

// Inicializador Global do Supabase (Para uso nos arquivos HTML)
// Isso verifica se a biblioteca do Supabase foi injetada no HTML antes de rodar
document.addEventListener("DOMContentLoaded", () => {
  if (window.supabase) {
    window.supabaseClient = window.supabase.createClient(
      window.ENV.SUPABASE_URL,
      window.ENV.SUPABASE_KEY
    );
    console.log("✅ K-DEV DATABASE: Supabase Conectado e Pronto para Operar.");
  } else {
    console.error("❌ ERRO: Adicione o script do Supabase no <head> do seu HTML!");
  }
});
