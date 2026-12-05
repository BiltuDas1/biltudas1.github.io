import { getDb } from "../lib/db.server";
import { getCookie } from "./utils/cookie";
import { AccessToken } from "./utils/jwt/accessToken";

const responseHeadersMap = new WeakMap<Request, Headers>();

export function getResponseHeaders(request: Request) {
  return responseHeadersMap.get(request);
}

export async function createContext({ request }: { request: Request }) {
  const headers = new Headers();

  responseHeadersMap.set(request, headers);

  // Verifying access token
  const token = getCookie(request.headers.get("Cookie"), "access_token");
  let isAuthenticated = false;

  if (token) {
    try {
      await AccessToken.verify(token);
      isAuthenticated = true;
    } catch {
      isAuthenticated = false;
    }
  }

  return {
    request,
    headers,
    db: await getDb(),
    isAuthenticated,
  };
}

export type GraphQLContext = Awaited<ReturnType<typeof createContext>>;
