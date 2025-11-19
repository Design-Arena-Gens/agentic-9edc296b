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
  title: "Warm Shelter · Cinematic Cat Moment",
  description:
    "Sebuah vignette sinematik tentang anak kucing yang berteduh dan sentuhan hangat sang induk di tengah hujan deras.",
  openGraph: {
    title: "Warm Shelter · Cinematic Cat Moment",
    description:
      "Slow-motion hujan, close-up emosional, dan nuansa hangat yang melindungi anak kucing kecil.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "Warm Shelter · Cinematic Cat Moment",
    description:
      "Anak kucing kecil berteduh hingga rasa aman hadir bersama induknya.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
