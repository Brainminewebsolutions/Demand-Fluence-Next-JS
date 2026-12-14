import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquireWidget from "@/components/EnquireWidget";
import SiteOnly from "@/components/SiteOnly";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DemandFluence | Smart B2B Lead Generation To Drive Your Growth",
  description:
    "DemandFluence is a B2B lead generation, appointment setting, and demand generation company helping businesses connect with decision makers.",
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
      <body className="min-h-full flex flex-col bg-white text-[#1e242b]">
        <SiteOnly>
          <Navbar />
        </SiteOnly>
        <main className="flex-1">{children}</main>
        <SiteOnly>
          <Footer />
          <EnquireWidget />
        </SiteOnly>
      </body>
    </html>
  );
}
