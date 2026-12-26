export function neonConnectionString(raw: string): string {
  const url = new URL(raw);
  url.searchParams.set("uselibpqcompat", "true");
  return url.toString();
}
