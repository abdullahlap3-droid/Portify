import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "@/app/globals.css";
import { BrowserWarning } from "@/components/BrowserWarning";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { ToastContainer } from "@/components/ui/Toast";

export const metadata: Metadata = {
  metadataBase: new URL("https://portify.pk"),
  title: {
    default: "Portify — Build Your Portfolio in 60 Seconds",
    template: "%s | Portify"
  },
  description: "Create a professional portfolio website in minutes. Fill a form, pick a template, download your HTML file. Free to start.",
  keywords: ["portfolio builder", "portfolio website", "free portfolio", "developer portfolio", "Pakistan"],
  openGraph: {
    type: "website",
    url: "https://portify.pk",
    title: "Portify — Build Your Portfolio in 60 Seconds",
    description: "Create a professional portfolio in minutes. No coding required.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Portify — Build Your Portfolio in 60 Seconds",
    images: ["/og-image.png"]
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
          <Footer />
          <BrowserWarning />
          <ToastContainer />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
