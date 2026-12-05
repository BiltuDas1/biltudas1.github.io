import { AccessToken } from "./accessToken.ts";
import { RefreshToken } from "./refreshToken.ts";

export class JWT {
  public readonly accessToken: AccessToken;
  public readonly refreshToken: RefreshToken;

  private constructor(accessToken: AccessToken, refreshToken: RefreshToken) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
  }

  /**
   * Create a new access and refresh token pair.
   */
  static async create(sub: string): Promise<JWT> {
    const [accessToken, refreshToken] = await Promise.all([
      AccessToken.create(sub),
      RefreshToken.create(sub),
    ]);

    return new JWT(accessToken, refreshToken);
  }

  /**
   * Return both tokens as an object.
   */
  toObj(): {
    access_token: string;
    refresh_token: string;
  } {
    return {
      access_token: this.accessToken.getToken(),
      refresh_token: this.refreshToken.getToken(),
    };
  }

  /**
   * Verify an existing refresh token.
   */
  static async toRefreshToken(token: string): Promise<RefreshToken | null> {
    try {
      return await RefreshToken.verify(token);
    } catch {
      return null;
    }
  }

  /**
   * Verify an existing access token.
   */
  static async toAccessToken(token: string): Promise<AccessToken | null> {
    try {
      return await AccessToken.verify(token);
    } catch {
      return null;
    }
  }
}
