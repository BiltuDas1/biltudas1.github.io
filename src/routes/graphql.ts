import { yoga } from "../graphql/server";
import { getResponseHeaders } from "../graphql/context";
import type { Route } from "./+types/graphql";

async function handleGraphQL(request: Request) {
  const response = await yoga.fetch(request);

  const headers = getResponseHeaders(request);

  if (headers) {
    for (const cookie of headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
    }
  }

  return response;
}

export function loader({ request }: Route.LoaderArgs) {
  return handleGraphQL(request);
}

export function action({ request }: Route.ActionArgs) {
  return handleGraphQL(request);
}
