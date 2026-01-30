import { Facebook, Instagram, Twitter, Linkedin, Youtube, Flower } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#5E317F] text-white pt-20 pb-8 px-8 md:px-24 lg:px-32 font-sans relative overflow-hidden">
      
      {/* Background decoration (subtle approximation of the circles/leaves if needed, or keeping it clean as per color request) 
          To exactly match the image background graphic would require an SVG asset, 
          but for now we focus on the color #5E317F and layout. 
      */}

      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between gap-16 relative z-10">
        
        {/* Left Side: Logo, Nav, Socials */}
        <div className="flex flex-col gap-10">
            {/* Logo */}
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                 {/* Placeholder for the specific logo shape in image, using a generic flower for now */}
                 <Flower className="w-10 h-10 text-primary fill-current" />
            </div>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-8 text-sm font-medium tracking-wide">
                <Link href="#" className="hover:opacity-80 transition">Home</Link>
                <Link href="#" className="hover:opacity-80 transition">About</Link>
                <Link href="#" className="hover:opacity-80 transition">Shop</Link>
                <Link href="#" className="hover:opacity-80 transition">Blogs</Link>
                <Link href="#" className="hover:opacity-80 transition">Gallery</Link>
                <Link href="#" className="hover:opacity-80 transition">Contact Us</Link>
            </nav>

            {/* Social Icons */}
            <div className="flex gap-6">
                <Link href="#" className="hover:opacity-80 transition"><Facebook className="w-5 h-5 fill-current" /></Link>
                <Link href="#" className="hover:opacity-80 transition"><Instagram className="w-5 h-5" /></Link>
                <Link href="#" className="hover:opacity-80 transition"><Twitter className="w-5 h-5 fill-current" /></Link>
                <Link href="#" className="hover:opacity-80 transition"><Linkedin className="w-5 h-5 fill-current" /></Link>
                <Link href="#" className="hover:opacity-80 transition"><Youtube className="w-5 h-5 fill-current" /></Link>
            </div>
        </div>

        {/* Right Side: Subscribe */}
        <div className="flex flex-col gap-4 max-w-md w-full">
            <h4 className="font-bold text-lg">Subscribe</h4>
            <div className="flex flex-col sm:flex-row gap-4">
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="flex-1 bg-transparent border border-white/30 rounded-lg px-4 py-3 placeholder-white/50 focus:outline-none focus:border-white transition"
                />
                <button className="bg-white text-primary font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition uppercase text-sm tracking-wider">
                    Subscribe
                </button>
            </div>
            <p className="text-white/60 text-xs">
                By Subscribing You Agree To With Our Privacy Policy
            </p>
        </div>

      </div>

      {/* Divider */}
      <div className="w-full h-px bg-white/20 my-12 relative z-10"></div>

      {/* Bottom Footer */}
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/80 relative z-10">
          <div className="flex gap-6 underline decoration-transparent hover:decoration-white/80 transition-all">
              <Link href="#" className="hover:text-white">Privacy Policy</Link>
              <Link href="#" className="hover:text-white">Terms Of Service</Link>
              <Link href="#" className="hover:text-white">Cookies Settings</Link>
          </div>
          <div>
              © 2025 Copyright. All Rights Reserved.
          </div>
      </div>
    </footer>
  );
}
