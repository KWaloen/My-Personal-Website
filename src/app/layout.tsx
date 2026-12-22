import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "🧑‍💻 Kai Waløen",
  // Inline emoji SVG icon: no extra request, and no /favicon.ico 404.
  icons: {
    icon: "🧑‍💻",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* <Navigation /> */}
        {children}
      </body>
    </html>
  );
}
