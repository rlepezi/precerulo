import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "PRECERULO · Cerros de El Rulo, Millahue y Chillehue, Coinco";
const siteDescription =
  "ONG comunitaria dedicada a la protección y conservación de los cerros de El Rulo, Millahue y Chillehue en Coinco, Chile. Educación ambiental, memoria territorial y participación para defender el bosque esclerófilo.";

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: "%s · PRECERULO",
  },
  description: siteDescription,
  metadataBase: new URL("https://PRECERULO.example.org"),
  icons: {
    icon: [
      { url: "/logo/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/logo/icon.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/logo/icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    type: "website",
    locale: "es_CL",
    siteName: "PRECERULO",
    images: [
      {
        url: "/logo/logo.png",
        width: 1200,
        height: 630,
        alt: "Logo PRECERULO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/logo/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[--background] font-sans text-[--foreground] antialiased`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen flex-col bg-linear-to-b from-emerald-50/40 via-[--background] to-[--background] dark:from-emerald-950/60 dark:via-[--surface] dark:to-[--surface]">
            <Navbar />
            <main className="flex-1">
              <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

