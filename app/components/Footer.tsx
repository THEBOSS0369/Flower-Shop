import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-4 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
        {/* Brand */}
        <div className="lg:col-span-2">
            <div className="w-10 h-10 bg-white rounded-br-2xl rounded-tl-2xl flex items-center justify-center text-primary font-serif font-bold text-2xl mb-6">
                N
            </div>
            <p className="text-white/80 max-w-sm mb-8 leading-relaxed">
                We deliver fresh, hand-picked flowers directly to your doorstep. 
                Spreading happiness, one bouquet at a time.
            </p>
            <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"><Linkedin className="w-5 h-5" /></a>
            </div>
        </div>

        {/* Links */}
        <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-white/80">
                <li><Link href="#" className="hover:text-white transition">Home</Link></li>
                <li><Link href="#" className="hover:text-white transition">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition">Services</Link></li>
                <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition">Contact</Link></li>
            </ul>
        </div>
        
        <div>
            <h4 className="font-bold text-lg mb-6">Shop</h4>
            <ul className="space-y-4 text-white/80">
                <li><Link href="#" className="hover:text-white transition">All Flowers</Link></li>
                <li><Link href="#" className="hover:text-white transition">Occasions</Link></li>
                <li><Link href="#" className="hover:text-white transition">Plants</Link></li>
                <li><Link href="#" className="hover:text-white transition">Sale</Link></li>
            </ul>
        </div>

         <div>
            <h4 className="font-bold text-lg mb-6">Help</h4>
            <ul className="space-y-4 text-white/80">
                <li><Link href="#" className="hover:text-white transition">Customer Service</Link></li>
                <li><Link href="#" className="hover:text-white transition">FAQ</Link></li>
                <li><Link href="#" className="hover:text-white transition">Terms & Conditions</Link></li>
                <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
            </ul>
        </div>
      </div>

      <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between text-white/60 text-sm">
        <p>&copy; 2024 Flower Shop. All rights reserved.</p>
        <p className="flex items-center gap-1 mt-2 md:mt-0">
            Made with <Heart className="w-4 h-4 fill-secondary text-secondary" /> by Antigravity
        </p>
      </div>
    </footer>
  );
}
