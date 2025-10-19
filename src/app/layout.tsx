import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chris Manfredi | Developer & Designer",
  description:
    "Portfolio of Chris Manfredi - a developer and designer crafting digital products with a focus on usability, performance, and brand storytelling.",
  metadataBase: new URL("https://cmanfredi.dev"),
  openGraph: {
    title: "Chris Manfredi | Developer & Designer",
    description:
      "Explore selected work, experience, and ways to collaborate with Chris Manfredi.",
    url: "https://cmanfredi.dev",
    siteName: "cmanfredi",
    images: [
      {
        url: "/hero-2.svg",
        width: 1200,
        height: 630,
        alt: "Abstract dark-blue gradient artwork",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chris Manfredi | Developer & Designer",
    description:
      "Design-led engineering for ambitious teams. Explore the cmanfredi portfolio.",
    images: ["/hero-2.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)] antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1 px-6 pb-20">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
