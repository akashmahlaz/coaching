import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/theme-provider";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prudence IAS - Best Online UPSC Pre-Foundation and Mentoring Platform  ",
  description: "Connect with expert coaches across academics, fitness, career development, music, and more. Book sessions, track progress, and achieve your goals with personalized coaching.",
  keywords: ["coaching", "tutoring", "learning", "education", "fitness", "career", "music", "upsc", "mentorship", "expert guidance", "online coaching", "UPSC coaching"],
  authors: [{ name: "Anurag Kashyap" }],
  openGraph: {
    title: "Prudence IAS - Best Online UPSC Pre-Foundation and Mentoring Platform ",
    description: "Connect with expert coaches across academics, fitness, career development, music, and more.",
    type: "website",
    url: "https://prudence.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
           <SessionProvider >
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster />
           </SessionProvider>
        </ThemeProvider>
        
      </body>
    </html>
  );
}
