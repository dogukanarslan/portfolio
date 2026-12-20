import type { Metadata } from "next";
import { Gelasio } from "next/font/google";
import "./globals.css";
import data from "./data.json";

const gelasio = Gelasio({ subsets: ["latin"], variable: "--font-gelasio", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: data.name
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${gelasio.variable}`}>
      <body>
        <div className="container">
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
