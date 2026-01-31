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
  title: "Flowers & Co. | Fresh Blooms Delivered",
  description: "Handcrafted bouquets for every occasion, delivered fresh daily.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌸</text></svg>",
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
        className={`${cormorant.variable} antialiased font-serif`}
      >
        <CartProvider>
          {children}
        </CartProvider>
        <script src="/widget.js" defer></script>
      </body>
    </html>
  );
}
