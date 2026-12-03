import type { Metadata, Viewport } from "next";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/urbanist/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Back to Ruhuna | Faculty of Science, University of Ruhuna",
    template: "%s | Back to Ruhuna",
  },
  description:
    "Back to Ruhuna brings together Faculty of Science alumni, academics, students and friends of Ruhuna to strengthen the community and support future generations.",
  openGraph: {
    title: "Back to Ruhuna",
    description: "Reconnect. Give Back. Grow Together.",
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
