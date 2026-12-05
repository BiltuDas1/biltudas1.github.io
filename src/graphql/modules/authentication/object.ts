import { builder } from "../../builder";
import type { AuthResponseType } from "./types";

export const AuthResponse = builder
  .objectRef<AuthResponseType>("AuthResponse")
  .implement({
    fields: (t) => ({
      status: t.exposeBoolean("status"),
      message: t.exposeString("message"),
    }),
  });
