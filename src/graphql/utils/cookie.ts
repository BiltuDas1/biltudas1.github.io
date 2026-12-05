interface CookieOptions {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "Strict" | "Lax" | "None";
  path?: string;
  maxAge?: number;
  expires?: Date;
}

export function generateCookie(
  name: string,
  value: string,
  options: CookieOptions = {},
): string {
  const {
    httpOnly = true,
    secure = true,
    sameSite = "Strict",
    path = "/",
    maxAge,
    expires,
  } = options;

  const cookie = [
    `${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
    `Path=${path}`,
    `SameSite=${sameSite}`,
    ...(httpOnly ? ["HttpOnly"] : []),
    ...(secure ? ["Secure"] : []),
    ...(maxAge !== undefined ? [`Max-Age=${maxAge}`] : []),
    ...(expires ? [`Expires=${expires.toUTCString()}`] : []),
  ];

  return cookie.join("; ");
}

export function getCookie(
  cookieHeader: string | null,
  name: string,
): string | null {
  if (!cookieHeader) return null;

  const cookie = cookieHeader
    .split(";")
    .find((item) => item.trim().startsWith(`${name}=`));

  return cookie
    ? decodeURIComponent(cookie.trim().slice(name.length + 1))
    : null;
}
