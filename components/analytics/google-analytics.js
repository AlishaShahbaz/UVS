/**
 * GOOGLE ANALYTICS 4.
 *
 * One Google tag, loaded after the page is interactive so it never competes
 * with the first paint. The measurement ID is public by design — it ships in
 * the page source on every GA4 site — so it lives here as a constant rather
 * than in an environment variable that a new deployment could forget to set.
 *
 * Property: "Universal Virtual Support" · stream: "UVS Website".
 */

'use client';

import Script from 'next/script';

export const GA_MEASUREMENT_ID = 'G-9CY0PW2Y3D';

export function GoogleAnalytics() {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
