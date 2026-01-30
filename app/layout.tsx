import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google"; // Changed to Cormorant Garamond
import "./globals.css";
import { CartProvider } from "./context/CartContext";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Flowers & Co.",
  description: "Fresh flowers delivered daily.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} antialiased font-serif`}
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
