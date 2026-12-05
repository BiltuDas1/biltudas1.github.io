import { createYoga } from "graphql-yoga";
import { useDisableIntrospection } from "@graphql-yoga/plugin-disable-introspection";
import { schema } from "./schema";
import { createContext } from "./context";

const isProduction = process.env.NODE_ENV === "production";

export const yoga = createYoga({
  schema,
  graphqlEndpoint: "/api",
  graphiql: !isProduction,
  landingPage: false,
  context: createContext,

  plugins: [...(isProduction ? [useDisableIntrospection()] : [])],
});
