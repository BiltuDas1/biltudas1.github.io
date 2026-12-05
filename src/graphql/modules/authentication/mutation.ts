import { ACCESS_TOKEN_EXPIRY, REFRESH_TOKEN_EXPIRY } from "../../config";
import { generateCookie } from "../../utils/cookie";
import { JWT } from "../../utils/jwt/jwt";
import { builder } from "../../builder";
import { UnconfiguredError } from "./exceptions/unconfigured";
import { AuthResponse } from "./object";
import { verifyOtp } from "./services/otp";

builder.mutationField("login", (t) =>
  t.field({
    type: AuthResponse,
    args: {
      otp: t.arg.string({ required: true }),
    },
    resolve: async (_parent, { otp }, ctx) => {
      try {
        const result = await verifyOtp(otp);
        if (!result) {
          return {
            status: false,
            message: "Invalid or expired OTP",
          };
        }

        const jwt = await JWT.create("admin");
        ctx.headers.append(
          "Set-Cookie",
          generateCookie("access_token", jwt.accessToken.getToken(), {
            httpOnly: true,
            secure: true,
            sameSite: "Strict",
            path: "/api",
            maxAge: ACCESS_TOKEN_EXPIRY,
          }),
        );

        ctx.headers.append(
          "Set-Cookie",
          generateCookie("refresh_token", jwt.refreshToken.getToken(), {
            httpOnly: true,
            secure: true,
            sameSite: "Strict",
            path: "/api/token/refresh",
            maxAge: REFRESH_TOKEN_EXPIRY,
          }),
        );

        return {
          status: true,
          message: "Login successful",
        };
      } catch (error) {
        if (error instanceof UnconfiguredError) {
          return {
            status: false,
            message: "Secret key is not configured yet",
          };
        }
        return {
          status: false,
          message: "Unknown Error",
        };
      }
    },
  }),
);
