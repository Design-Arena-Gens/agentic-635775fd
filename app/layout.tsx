import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Twitter AI Automation Workflow",
  description: "n8n-style workflow builder for Twitter automation with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
