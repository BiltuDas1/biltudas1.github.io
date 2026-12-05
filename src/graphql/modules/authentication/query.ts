import { builder } from "../../builder";
import { AuthResponse } from "./object";

builder.queryField("me", (t) =>
  t.field({
    type: AuthResponse,
    resolve: async (_parent, _args, ctx) => {
      return {
        status: ctx.isAuthenticated,
        message: ctx.isAuthenticated ? "Authenticated" : "Unauthenticated",
      };
    },
  }),
);
