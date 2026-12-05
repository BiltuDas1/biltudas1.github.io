import { GraphQLClient } from "graphql-request";

let client: GraphQLClient | undefined;

export function getGraphQLClient() {
  if (!client) {
    client = new GraphQLClient(`${window.location.origin}/api`, {
      credentials: "include",
    });
  }

  return client;
}
