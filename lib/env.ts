/** "hash" para hospedagens de página única (#slug); "path" para /projetos/slug. */
export const ROUTING: "hash" | "path" = process.env.NEXT_PUBLIC_ROUTING === "hash" ? "hash" : "path";
const BASE = ROUTING === "hash" ? "./" : "/";
export const asset = (p: string) => BASE + p.replace(/^\//, "");
