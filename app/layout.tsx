import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Ban Early Warning | Protect Your Stripe Account",
  description: "Monitor your Stripe account patterns and get warned before potential bans using ML-powered risk analysis."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="02728cd9-2893-443c-abba-b6c6bfa1d0d1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
