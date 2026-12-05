import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { generateUrlSafeToken } from "../token.ts";
import {
  EDDSA_PRIVATE_KEY,
  EDDSA_PUBLIC_KEY,
  REFRESH_TOKEN_EXPIRY,
} from "../../config.ts";

const ALG = "EdDSA";

interface RefreshTokenPayload extends JWTPayload {
  sub: string;
  jti: string;
  iat: number;
  exp: number;
  typ: "refresh";
}

export class RefreshToken {
  private readonly payload: RefreshTokenPayload;
  private readonly token: string;

  private constructor(payload: RefreshTokenPayload, token: string) {
    this.payload = payload;
    this.token = token;
  }

  /**
   * Create and sign a new refresh token.
   */
  static async create(sub: string): Promise<RefreshToken> {
    if (!sub.trim()) {
      throw new Error("Subject cannot be empty");
    }

    const expiry = Number(REFRESH_TOKEN_EXPIRY);

    if (!Number.isSafeInteger(expiry) || expiry <= 0) {
      throw new Error("Invalid refresh token expiry configuration");
    }

    const now = Math.floor(Date.now() / 1000);
    const jti = generateUrlSafeToken();
    const exp = now + expiry;

    const token = await new SignJWT({
      typ: "refresh",
    })
      .setProtectedHeader({ alg: ALG })
      .setSubject(sub)
      .setJti(jti)
      .setIssuedAt(now)
      .setExpirationTime(exp)
      .sign(EDDSA_PRIVATE_KEY);

    return new RefreshToken(
      {
        sub,
        jti,
        iat: now,
        exp,
        typ: "refresh",
      },
      token,
    );
  }

  /**
   * Verify an existing refresh token.
   */
  static async verify(token: string): Promise<RefreshToken> {
    const { payload } = await jwtVerify(token, EDDSA_PUBLIC_KEY, {
      algorithms: [ALG],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.jti !== "string" ||
      typeof payload.iat !== "number" ||
      typeof payload.exp !== "number" ||
      payload.typ !== "refresh"
    ) {
      throw new Error("Invalid refresh token payload");
    }

    return new RefreshToken(payload as RefreshTokenPayload, token);
  }

  getToken(): string {
    return this.token;
  }

  getJti(): string {
    return this.payload.jti;
  }

  getSub(): string {
    return this.payload.sub;
  }

  creationTime(): number {
    return this.payload.iat;
  }

  expiryTime(): number {
    return this.payload.exp;
  }
}
