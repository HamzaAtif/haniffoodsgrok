import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { QuoteProvider } from "@/components/site/quote";
import { SiteFrame } from "@/components/site/chrome";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Hanif Food & Caterers | Wedding Catering in Karachi" },
      {
        name: "description",
        content:
          "Hanif Food & Caterers, led by Atif Hanif, plates Baraat, Valima, Nikah, and Mehndi across Karachi. Laloo Khait, Liaquatabad. Call +92 333 2187562.",
      },
      { name: "theme-color", content: "#0F172A" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:opsz,wght@5..120,500;600;700&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-paper text-ink">
        <PreviewHostBridge />
        <AuthProvider>
          <QuoteProvider>
            <SiteFrame>
              <Outlet />
            </SiteFrame>
          </QuoteProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
