"use client";
import { ApolloProvider } from "@apollo/client/react/index.js";
import { Oswald, Geist_Mono } from "next/font/google";
import "./globals.css";
import { client } from "./client";

const geistSans = Oswald({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ApolloProvider client={client}>{children}</ApolloProvider>
      </body>
    </html>
  );
}
