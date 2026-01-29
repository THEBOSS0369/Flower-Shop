import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google"; // Changed Lato to DM Sans
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({ // Changed variable name
  variable: "--font-dm-sans", // Changed variable string
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Curated Blooms | Crafted Happiness",
  description: "Fresh flowers delivered with love.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} antialiased font-sans`} // usage
      >
        {children}
      </body>
    </html>
  );
}
