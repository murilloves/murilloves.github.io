// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Murillo - Senior Frontend Software Engineer",
  description:
    "Portfolio of Murillo, a Senior Frontend Software Engineer specializing in React, TypeScript, GraphQL, and modern web technologies.",
  keywords:
    "Frontend Engineer, React, TypeScript, GraphQL, Next.js, Web Development",
  authors: [{ name: "Murillo" }],
  openGraph: {
    title: "Murillo - Senior Frontend Software Engineer",
    description: "Portfolio showcasing modern web development expertise",
    url: "https://murillo-portfolio.vercel.app",
    siteName: "Murillo Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Murillo - Senior Frontend Software Engineer",
    description: "Portfolio showcasing modern web development expertise",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
