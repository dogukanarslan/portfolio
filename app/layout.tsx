import type { Metadata } from "next";
import "./globals.css";
import data from "./data.json";

export const metadata: Metadata = {
  title: data.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
