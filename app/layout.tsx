import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import { ConvexClientProvider } from "@/components/ConvexClientProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Wing0015 - Dewanbag Sharif",
    template: "%s | Wing0015 - Dewanbag Sharif",
  },
  description: "Wing0015 - Dewanbag Sharif Entry Management System",
  openGraph: {
    title: "Wing0015 - Dewanbag Sharif",
    description: "Wing0015 - Dewanbag Sharif Entry Management System",
    url: "/",
    siteName: "Wing0015 - Dewanbag Sharif",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Wing0015 - Dewanbag Sharif Entry Management System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wing0015 - Dewanbag Sharif",
    description: "Wing0015 - Dewanbag Sharif Entry Management System",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${inter.variable} ${hindSiliguri.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <Navbar />
        <ConvexClientProvider>
          <main className="pt-18 min-h-screen">{children}</main>
        </ConvexClientProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}