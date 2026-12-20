/** Tell the public site to refresh right now (call after any admin save). */
export async function revalidateSite() {
  try { await fetch("/api/revalidate", { method: "POST" }); } catch { /* the site refreshes on its own within a minute */ }
}
