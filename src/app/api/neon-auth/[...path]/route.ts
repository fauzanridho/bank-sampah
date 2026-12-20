import { NextResponse } from "next/server";
import { getNeonAuth } from "@/lib/auth/server";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

function createLazyHandler(method: HttpMethod) {
  return async (
    request: Request,
    context: { params: Promise<{ path: string[] }> }
  ) => {
    const neonAuth = getNeonAuth();
    if (!neonAuth) {
      return NextResponse.json(
        { message: "Neon Auth is not configured (missing NEON_AUTH_BASE_URL or NEON_AUTH_COOKIE_SECRET)" },
        { status: 503 }
      );
    }
    const handlers = neonAuth.handler();
    return handlers[method](request, context);
  };
}

export const GET = createLazyHandler("GET");
export const POST = createLazyHandler("POST");
export const PUT = createLazyHandler("PUT");
export const PATCH = createLazyHandler("PATCH");
export const DELETE = createLazyHandler("DELETE");
