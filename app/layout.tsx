import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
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
  title: 'CaptureVideo - Enregistreur d’Écran Léger & Montage Rapide',
  description: 'Enregistrez votre écran et découpez vos vidéos instantanément sans saturer votre RAM. Propulsé par Go, gRPC et FFmpeg. Téléchargement gratuit.',
  keywords: ['enregistreur ecran leger', 'decouper video sans reencodage', 'capture video pc gratuit', 'capturevideo', 'outil ffmpeg rpc'],
  openGraph: {
    title: 'CaptureVideo - Enregistreur d’Écran Léger',
    description: 'Enregistrez et éditez vos vidéos en moins de 2 secondes grâce à la puissance de Go et FFmpeg.',
    url: 'https://capvideo-1mwt.vercel.app/',
    siteName: 'CaptureVideo',
    images: [
      {
        url: 'https://capvideo-1mwt.vercel.app/', // Image affichée lors des partages LinkedIn/Twitter
        width: 1200,
        height: 630,
      },
    ],
    locale: 'fr_FR',
    type: 'website',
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
      <body className="min-h-full flex flex-col">
        {children}
       <Analytics />
      </body>
    </html>
  );
}
