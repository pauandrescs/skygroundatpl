import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "SkyGround ATPL | Professional Pilot Training Ecosystem",
    template: "%s | SkyGround ATPL"
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  description: "The gold standard in digital ATPL preparation and pilot training aids. Real-time question banks, simulator hubs, and progress tracking for EASA & FAA flight students.",
  keywords: ["ATPL", "pilot training", "EASA exams", "FAA pilot", "flight academy", "digital logbook", "aviation question bank", "SkyGround"],
  authors: [{ name: "SkyGround Systems ASA" }],
  creator: "SkyGround Systems",
  publisher: "SkyGround Systems ASA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://skygroundatpl.com"),
  openGraph: {
    title: "SkyGround ATPL | Professional Pilot Training",
    description: "Master your ATPL exams with the industry's most advanced digital ecosystem.",
    url: "https://skygroundatpl.com",
    siteName: "SkyGround ATPL",
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkyGround ATPL | Professional Pilot Training",
    description: "The digital backbone for the next generation of aviators.",
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
