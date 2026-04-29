import type { Metadata } from "next";
import "../src/styles.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "ApplyFlow — Track every job application",
  description:
    "A modern, minimal CRM for your job hunt. Track applications, interviews, and offers in one place.",
  openGraph: {
    title: "ApplyFlow",
    description: "A modern, minimal CRM for your job hunt.",
    type: "website",
  },
  twitter: {
    card: "summary",
    site: "@Lovable",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
