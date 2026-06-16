import { ClerkProvider } from "@clerk/nextjs";
// import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/providers/theme-provider";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Providers } from "@/components/providers";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GolAhora - Reserva tu cancha deportiva",
  description: "Plataforma moderna para reservas de canchas deportivas",
};

const queryClient = new QueryClient();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider >
      <html
        lang="es"
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
     
          <body className="font-sans antialiased bg-background text-foreground">
               <Providers>
                {children}
                  {/* {process.env.NODE_ENV === 'production' && <Analytics />} */}
                </Providers>
                </body>

      
      </html>
    </ClerkProvider>
  );
}
