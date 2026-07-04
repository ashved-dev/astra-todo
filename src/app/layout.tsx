import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todoist Room3",
  description: "A local-first Todoist-style task app baseline."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
