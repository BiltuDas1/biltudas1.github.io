import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { getDb } from "./lib/db.server";
import { useRouteLoaderData } from "react-router";

import "./styles/main.css";
import "@fontsource-variable/quicksand";
import "@fontsource-variable/saira";
import { settings } from "./db/schema";
import { eq } from "drizzle-orm";
import GoogleAnalytics from "./components/analytics/google-analytics";
import { AppToastProvider } from "./components/ui/toast";

export async function loader() {
  const db = await getDb();

  const [analyticsSetting] = await db
    .select({ value: settings.value })
    .from(settings)
    .where(eq(settings.key, "google_analytics_tracking_id"))
    .limit(1);

  return {
    gaMeasurementId: analyticsSetting?.value ?? null,
  };
}

export function Layout({ children }: { children: React.ReactNode }) {
  const data = useRouteLoaderData<typeof loader>("root");

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="only light" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <Meta />
        <Links />
        <GoogleAnalytics measurementId={data?.gaMeasurementId ?? null} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <AppToastProvider>
      <Outlet />
    </AppToastProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong!";
  let details = "An unexpected error occurred.";

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404 - Not Found" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (error instanceof Error) {
    details = error.message;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold">{message}</h1>
      <p className="mt-3 text-text-ternary">{details}</p>
      <a href="/" className="mt-6 underline">
        Return to homepage
      </a>
    </main>
  );
}
