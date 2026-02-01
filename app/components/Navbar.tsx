"use client";

import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="w-full py-6 px-4 md:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-br-2xl rounded-tl-2xl flex items-center justify-center text-white font-serif font-bold text-xl">
              N
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-primary transition">Home</Link>
            <Link href="/shop" className="hover:text-primary transition">Shop</Link>
            <Link href="/about" className="hover:text-primary transition">About</Link>
            <Link href="/contact" className="hover:text-primary transition">Contact</Link>
          </div>

          {/* Action Icons & Mobile Menu Toggle */}
          <div className="flex items-center gap-4 text-gray-600">
            <Link href="/shop" className="group relative p-2 hover:bg-primary/10 hover:text-primary rounded-full transition hidden md:block">
              <Search className="w-5 h-5" />
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none shadow-lg">
                Search
              </span>
            </Link>
            {/* <button className="group relative p-2 hover:bg-primary/10 hover:text-primary rounded-full transition hidden md:block">
              <User className="w-5 h-5" />
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none shadow-lg">
                Account
              </span>
            </button> */}
            <Link href="/cart" className="group relative p-2 hover:bg-primary/10 hover:text-primary rounded-full transition relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-secondary text-[10px] text-white flex items-center justify-center rounded-full font-bold">
                    {cartCount}
                  </span>
              )}
              <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none shadow-lg">
                Cart ({cartCount})
              </span>
            </Link>
            
            {/* Hamburger Icon */}
            <button 
                className="p-2 md:hidden hover:bg-gray-100 rounded-full transition"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6 text-primary" />}
            </button>
          </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg py-4 px-6 flex flex-col gap-4 font-serif text-lg text-gray-900 animate-in slide-in-from-top-5 duration-200">
             <Link href="/" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>Home</Link>
             <Link href="/shop" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>Shop</Link>
             <Link href="/about" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>About</Link>
             <Link href="/contact" className="hover:text-primary transition" onClick={() => setIsOpen(false)}>Contact</Link>
             <div className="h-px bg-gray-100 w-full my-1"></div>
             <div className="flex items-center gap-4 text-sm font-sans text-gray-500">
                 <Link href="#" className="flex items-center gap-2 hover:text-primary transition">
                     <Search className="w-4 h-4" /> Search
                 </Link>
                 <Link href="#" className="flex items-center gap-2 hover:text-primary transition">
                     <User className="w-4 h-4" /> Account
                 </Link>
                 <Link href="/cart" className="flex items-center gap-2 hover:text-primary transition" onClick={() => setIsOpen(false)}>
                     <ShoppingBag className="w-4 h-4" /> Cart ({cartCount})
                 </Link>
             </div>
          </div>
      )}
    </nav>
  );
}
