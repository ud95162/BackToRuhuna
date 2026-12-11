import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/urbanist/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? "https://www.backtoruhuna.com" : "http://localhost:3000")),
  title: {
    default: "Back to Ruhuna | Faculty of Science, University of Ruhuna",
    template: "%s | Back to Ruhuna",
  },
  description:
    "An alumni-led initiative of graduates from the Faculty of Science, University of Ruhuna, dedicated to giving back, reconnecting alumni and celebrating lifelong friendships.",
  openGraph: {
    title: "Back to Ruhuna",
    description: "Reconnect | Celebrate | Give Back. United by Roots. Driven by Purpose.",
    images: ["/images/hero-aerial-golden-hour.jpg"],
    locale: "en_LK",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2e0a12",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the launch script marks <html> before React loads.
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
