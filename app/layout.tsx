import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "PC Builder",
  description: "A Supabase-backed PC component configurator.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} min-h-screen bg-background font-sans text-foreground antialiased`}>
        <div className="min-h-screen">
          <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
            <div className="mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div className="min-w-0">
                <div className="truncate font-heading text-lg font-semibold">PC Builder</div>
                <div className="hidden text-xs text-muted-foreground sm:block">Supabase catalog: pc_builder_*</div>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
