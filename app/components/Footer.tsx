import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#5E317F] text-white pt-20 pb-8 px-8 md:px-24 lg:px-32 font-sans relative overflow-hidden">
      
      {/* Background decoration */}

      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between gap-16 relative z-10">
        
        {/* Left Side: Logo, Nav, Socials */}
        <div className="flex flex-col gap-10">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
                 <div className="w-16 h-16 bg-white rounded-br-[2rem] rounded-tl-[2rem] flex items-center justify-center text-primary font-serif font-bold text-4xl shadow-md">
                   N
                 </div>
                 <span className="text-3xl font-serif font-bold tracking-wide">Flowers & Co.</span>
            </Link>

            {/* Navigation */}
            <nav className="flex flex-wrap gap-8 text-sm font-medium tracking-wide">
                <Link href="/" className="hover:opacity-80 transition">Home</Link>
                <Link href="/about" className="hover:opacity-80 transition">About</Link>
                <Link href="/shop" className="hover:opacity-80 transition">Shop</Link>
                <Link href="/contact" className="hover:opacity-80 transition">Contact Us</Link>
            </nav>

            {/* Social Icons */}
            <div className="flex gap-6 items-center">
                <Link href="#" className="hover:scale-110 transition-transform duration-300">
                    {/* Facebook */}
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="12" fill="#1877F2"/>
                        <path d="M15 11.6H12.6V18H9.9V11.6H8.6V9.4H9.9V8.1C9.9 6.2 11 5.3 13.2 5.3C14.2 5.3 15.1 5.4 15.1 5.4V7.6H14.1C13.1 7.6 12.6 8.2 12.6 9V9.4H15.1L15 11.6Z" fill="white"/>
                    </svg>
                </Link>
                <Link href="#" className="hover:scale-110 transition-transform duration-300">
                    {/* Instagram */}
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#instagram-gradient)"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7ZM12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12C15 13.6569 13.6569 15 12 15Z" fill="white"/>
                        <circle cx="17" cy="7" r="1.5" fill="white"/>
                        <defs>
                            <linearGradient id="instagram-gradient" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#FFDC80"/>
                                <stop offset="0.25" stopColor="#F56040"/>
                                <stop offset="0.5" stopColor="#FD1D1D"/>
                                <stop offset="0.75" stopColor="#C13584"/>
                                <stop offset="1" stopColor="#833AB4"/>
                            </linearGradient>
                        </defs>
                    </svg>
                </Link>
                <Link href="#" className="hover:scale-110 transition-transform duration-300">
                    {/* Twitter */}
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22 4.5C21.2 4.8 20.4 5 19.5 5.1C20.4 4.6 21.1 3.8 21.4 2.8C20.6 3.3 19.6 3.6 18.6 3.8C17.7 2.9 16.5 2.4 15.2 2.4C12.7 2.4 10.6 4.5 10.6 7C10.6 7.4 10.7 7.7 10.8 8.1C6.9 7.9 3.5 6 1.3 3.3C0.9 4 0.7 4.7 0.7 5.6C0.7 7.2 1.5 8.6 2.8 9.4C2 9.4 1.3 9.2 0.7 8.9V9C0.7 11.2 2.3 13.1 4.5 13.5C4.1 13.6 3.7 13.7 3.2 13.7C2.9 13.7 2.6 13.7 2.3 13.6C2.9 15.4 4.6 16.8 6.6 16.8C5 18 3 18.8 0.8 18.8C0.4 18.8 0 18.8 0 18.8C2.1 20.1 4.6 20.9 7.2 20.9C15.9 20.9 20.7 13.7 20.7 7.5V6.9C21.6 6.3 22.4 5.4 23 4.5H22Z" fill="#1DA1F2"/>
                    </svg>
                </Link>
                <Link href="#" className="hover:scale-110 transition-transform duration-300">
                    {/* LinkedIn */}
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.1 2.9 22 4 22H20C21.1 22 22 21.1 22 20V4C22 2.9 21.1 2 20 2ZM8.3 18H5.6V9.3H8.3V18ZM6.9 8.1C6 8.1 5.3 7.4 5.3 6.5C5.3 5.6 6 4.9 6.9 4.9C7.8 4.9 8.6 5.6 8.6 6.5C8.6 7.4 7.8 8.1 6.9 8.1ZM18.4 18H15.7V13.8C15.7 12.8 15.3 12.1 14.4 12.1C13.7 12.1 13.3 12.6 13.1 13.1C13 13.3 13.1 13.6 13.1 13.9V18H10.4V9.3H13.1V10.5C13.5 9.9 14.2 9.2 15.3 9.2C17.3 9.2 18.4 10.4 18.4 13V18Z" fill="#0A66C2"/>
                    </svg>
                </Link>
                <Link href="#" className="hover:scale-110 transition-transform duration-300">
                    {/* YouTube */}
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M23.5 6.2C23.2 5.1 22.4 4.3 21.4 4C19.5 3.5 12 3.5 12 3.5C12 3.5 4.5 3.5 2.6 4C1.6 4.3 0.8 5.1 0.5 6.2C0 8.1 0 12 0 12C0 12 0 15.9 0.5 17.8C0.8 18.9 1.6 19.7 2.6 20C4.5 20.5 12 20.5 12 20.5C12 20.5 19.5 20.5 21.4 20C22.4 19.7 23.2 18.9 23.5 17.8C24 15.9 24 12 24 12C24 12 24 8.1 23.5 6.2Z" fill="#FF0000"/>
                        <path d="M9.6 15.5L15.8 12L9.6 8.5V15.5Z" fill="white"/>
                    </svg>
                </Link>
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
