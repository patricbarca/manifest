/**
 * Quién puede ver el panel (/admin): los emails de ADMIN_EMAILS (separados
 * por comas). Sin la variable, nadie.
 */
/** ¿Esta cuenta es de administrador? (por su id; busca su email). */
export async function isAdminUser(userId: string | undefined | null): Promise<boolean> {
  if (!userId || !(process.env.ADMIN_EMAILS ?? "").trim()) return false;
  const { db } = await import("@/lib/db/store");
  return isAdmin((await db.getUser(userId))?.email);
}

export function isAdmin(email: string | undefined | null): boolean {
  if (!email) return false;
  const list = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((x) => x.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}
