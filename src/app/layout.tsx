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
  title: "WorkBot",
  description:
    "An enterprise workflow platform that is being built to automate routine work with AI agents.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="mt-auto border-t">
          <p className="mx-auto w-full max-w-5xl px-4 py-6 text-sm text-muted-foreground">
            WorkBot · Built during Plank&apos;s AI FDE Course
          </p>
        </footer>
      </body>
    </html>
  );
}
