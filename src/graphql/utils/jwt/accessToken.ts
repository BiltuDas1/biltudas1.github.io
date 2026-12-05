import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { generateUrlSafeToken } from "../token";
import {
  ACCESS_TOKEN_EXPIRY,
  EDDSA_PRIVATE_KEY,
  EDDSA_PUBLIC_KEY,
} from "../../config";

const ALG = "EdDSA";

interface AccessTokenPayload extends JWTPayload {
  sub: string;
  jti: string;
  iat: number;
  exp: number;
  typ: "access";
}

export class AccessToken {
  private readonly payload: AccessTokenPayload;
  private readonly token: string;

  private constructor(payload: AccessTokenPayload, token: string) {
    this.payload = payload;
    this.token = token;
  }

  /**
   * Create and sign a new access token.
   */
  static async create(sub: string): Promise<AccessToken> {
    if (!sub.trim()) {
      throw new Error("Subject cannot be empty");
    }

    const expiry = Number(ACCESS_TOKEN_EXPIRY);

    if (!Number.isSafeInteger(expiry) || expiry <= 0) {
      throw new Error("Invalid access token expiry configuration");
    }

    const now = Math.floor(Date.now() / 1000);
    const jti = generateUrlSafeToken();

    const token = await new SignJWT({
      typ: "access",
    })
      .setProtectedHeader({ alg: ALG })
      .setSubject(sub)
      .setJti(jti)
      .setIssuedAt(now)
      .setExpirationTime(now + expiry)
      .sign(EDDSA_PRIVATE_KEY);

    return new AccessToken(
      {
        sub,
        jti,
        iat: now,
        exp: now + expiry,
        typ: "access",
      },
      token,
    );
  }

  /**
   * Verify an existing access token.
   */
  static async verify(token: string): Promise<AccessToken> {
    const { payload } = await jwtVerify(token, EDDSA_PUBLIC_KEY, {
      algorithms: [ALG],
    });

    if (
      typeof payload.sub !== "string" ||
      typeof payload.jti !== "string" ||
      typeof payload.iat !== "number" ||
      typeof payload.exp !== "number" ||
      payload.typ !== "access"
    ) {
      throw new Error("Invalid access token payload");
    }

    return new AccessToken(payload as AccessTokenPayload, token);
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
