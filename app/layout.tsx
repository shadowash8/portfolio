import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "./components/nav";
import { Footer } from "./components/footer";
import Grain from "./components/grain";
import "./globals.css";

const font = Inter({
  subsets: ["latin"],
});

const headingFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "A S H",
  description: "my website",
  alternates: {
    types: {
      "application/atom+xml": "/atom.xml",
    },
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
        className={`${font.className} ${headingFont.variable} antialiased max-w-xl mx-4 md:mx-auto my-4`}
      >
        <main className="flex-auto min-w-0 my-4 flex flex-col px-2 md:px-0">
          <div className="fixed inset-0 pointer-events-none bg-grid-pattern -z-10" />
          <Grain opacity={0.05} fps={10} grainSize={2} />
          <Navbar />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
