import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";

const handlers = toNextJsHandler(auth);

export async function GET(request: Request) {
  try {
    return await handlers.GET(request);
  } catch {
    console.error("Better Auth GET request failed", {
      path: new URL(request.url).pathname,
      method: request.method,
    });
    throw new Error("Authentication request failed.");
  }
}

export async function POST(request: Request) {
  try {
    return await handlers.POST(request);
  } catch {
    console.error("Better Auth POST request failed", {
      path: new URL(request.url).pathname,
      method: request.method,
    });
    throw new Error("Authentication request failed.");
  }
}
