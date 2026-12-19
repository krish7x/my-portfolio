import { DefaultLayout } from "@/components/layouts";
import Footer from "@/components/layouts/footer";
import Header from "@/components/layouts/header";
import { ScrollTop } from "@/components/micros/scroll-top";

import { Analytics } from "./analytics";
import { dmSans, jetbrainsMono } from "./fonts";
import "./globals.css";
import { ThemeProvider } from "./providers";

export const metadata = {
  title: "Krishnakumar Ganesh",
  description: "Welcome to Krishnakumar Ganesh's portfolio",
  keywords:
    "software engineer, portfolio, software developer, frontend developer krish7x Krishnakumar,Krishnakumar ganesh",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/krish.png"
        ></link>
      </head>
      <body
        className={`${dmSans.variable} ${jetbrainsMono.variable} bg-white font-sans text-zinc-900 antialiased selection:bg-blue-200/60 dark:bg-zinc-950 dark:text-zinc-50`}
      >
        <ThemeProvider>
          <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[600px] overflow-hidden">
            <div className="bg-grid absolute inset-0" />
            <div className="absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px] dark:bg-cyan-500/10" />
          </div>
          <div className="mx-auto min-h-screen w-full max-w-3xl px-4 sm:px-6">
            <DefaultLayout>
              <Header />
              <main>{children}</main>
              <Footer />
            </DefaultLayout>
            <Analytics />
          </div>
          <ScrollTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
