// Opsional. Isi dengan tautan responden Google Form untuk mengganti formulir NOMAD.
// Kosongkan untuk tetap menggunakan database NOMAD. Hanya alamat publik, tanpa API key.
const NOMAD_GOOGLE_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdyLsk--VvWHEJpDDISXHcwhYpre6LECBySJaP7ttjXtNvu4g/viewform";
(function configureWaitlist() {
  if (!NOMAD_GOOGLE_FORM) return;
  try {
    const url = new URL(NOMAD_GOOGLE_FORM);
    const allowed = url.hostname === "forms.gle" ||
      (url.hostname === "docs.google.com" && url.pathname.startsWith("/forms/") && url.pathname.includes("/viewform"));
    if (!allowed || url.protocol !== "https:" || url.username || url.password || url.port) return;
    for (const link of document.querySelectorAll("[data-waitlist]")) {
      link.href = url.href;
      link.rel = "noreferrer";
    }
    if (document.getElementById("signup")) location.replace(url.href);
  } catch { /* A malformed destination leaves the local signup intact. */ }
})();
