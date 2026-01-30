import { Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full py-6 px-4 md:px-12 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-br-2xl rounded-tl-2xl flex items-center justify-center text-white font-serif font-bold text-xl">
          N
        </div>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium text-gray-600">
        <Link href="/" className="hover:text-primary transition">Home</Link>
        <Link href="/shop" className="hover:text-primary transition">Shop</Link>
        <Link href="/about" className="hover:text-primary transition">About</Link>
        {/* <Link href="#" className="hover:text-primary transition">Blog</Link> */}
        <Link href="/contact" className="hover:text-primary transition">Contact</Link>
      </div>

      {/* Action Icons */}
      <div className="flex items-center gap-4 text-gray-600">
        <button className="p-2 hover:bg-gray-100 rounded-full transition">
          <Search className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition">
          <User className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full transition relative">
          <ShoppingBag className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
        </button>
      </div>
    </nav>
  );
}
