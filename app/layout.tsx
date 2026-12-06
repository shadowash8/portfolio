import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "./components/nav";
import { Footer } from "./components/footer";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const instrument = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-regular-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "A S H",
  description:
    "im a first-year computer science student and linux tinkerer who builds the tools he needs with free software.",
  alternates: {
    types: {
      "application/atom+xml": "/atom.xml",
    },
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.variable} ${instrument.variable} font-sans antialiased`}
      >
        <div className="mx-auto w-full max-w-[640px] px-6">
          <Navbar />
          <main className="min-w-0">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
