// Layout component for the Voctech MVP
import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { MobileNav } from "@/components/MobileNav";
import InstallPrompt from "@/components/InstallPrompt";
import { ContextMenu } from "@/components/ContextMenu";
import { FocusPlayer } from "@/components/FocusPlayer";
import { BuilderBadge } from "@/components/BuilderBadge";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Voctech Ventures | The 7-Day FOCUS CODE",
  description: "A brain-based system to regulate reward loops and master deep attention.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Voctech",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfdfd" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased h-full`}>
        <Providers>
          <Navbar />
          <SmoothScroll>
            <main className="pb-20 md:pb-0">
              {children}
            </main>
          </SmoothScroll>
          <MobileNav />
          <InstallPrompt />
          <ContextMenu />
          <FocusPlayer />
          <BuilderBadge />
        </Providers>
      </body>
    </html>
  );
}


