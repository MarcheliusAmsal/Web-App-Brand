import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function getServerSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireUser(callbackUrl = "/") {
  const session = await getServerSession();
  if (!session) {
    redirect(`/login?next=${encodeURIComponent(callbackUrl)}`);
  }
  if (session.user.role === "admin") {
    redirect("/admin");
  }
  return session;
}

export async function requireAdmin() {
  const session = await getServerSession();
  if (!session) {
    redirect("/login?next=%2Fadmin");
  }
  if (session.user.role !== "admin") {
    redirect("/?error=forbidden");
  }
  return session;
}
