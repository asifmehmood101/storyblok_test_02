import StoryblokProvider from "@/app/component/StoryblokProvider";
import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tour Guide App",
  description: "A tour guide app built with Next.js and Storyblok.",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <StoryblokProvider>
      <html lang="en">
         
        <body
          className={`${geistMono.variable} antialiased`}
        >
           <header>
          <nav className="container mx-auto px-4 w-full py-8 flex justify-between">
            <Link href={"/"}>Home</Link>
            <Link href={"/tours"}>Tours</Link>
          </nav>
          </header>  
          {children}
        </body>
      </html>
    </StoryblokProvider>
  );
}
