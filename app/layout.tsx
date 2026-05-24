import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CartProvider } from "@/store/cart-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://techbazaar.example"),
  title: {
    default: "TechBazaar | Premium Tech Gadgets Store",
    template: "%s | TechBazaar",
  },
  description:
    "Shop premium headphones, wearables, smart home devices, drones, and creator gadgets at TechBazaar.",
  openGraph: {
    title: "TechBazaar | Premium Tech Gadgets Store",
    description:
      "A modern product showcase for premium tech gadgets, accessories, and connected devices.",
    siteName: "TechBazaar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
