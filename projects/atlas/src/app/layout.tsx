import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuickMenu from "@/components/layout/QuickMenu";
import RevealObserver from "@/components/layout/RevealObserver";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atlas-urban.example"),
  title: "Atlas | The Living Twin for Every City",
  description:
    "Atlas builds living 3D digital twins of cities — uniting mobility, energy and asset data on one open standard, from small towns to metro regions.",
  applicationName: "Atlas",
  openGraph: { siteName: "Atlas", locale: "en_US", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen">
        <Header />
        {children}
        <Footer />
        <QuickMenu />
        <RevealObserver />
      </body>
    </html>
  );
}
