type GoogleAnalyticsProps = {
  measurementId: string | null;
};

export default function GoogleAnalytics({
  measurementId,
}: GoogleAnalyticsProps) {
  if (!measurementId) return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(measurementId)}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `,
        }}
      />
    </>
  );
}
