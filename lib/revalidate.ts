/** Tell the public site to refresh. Fire-and-forget (keepalive) so the admin never waits on it. */
export function revalidateSite() {
  try { return fetch("/api/revalidate", { method: "POST", keepalive: true }).catch(() => {}); } catch { return Promise.resolve(); }
}
