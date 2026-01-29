import Image from "next/image";

export default function Newsletter() {
  return (
    <section className="relative w-full h-[400px] flex items-center justify-center px-4 overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1490750967868-58cb75069ed6?auto=format&fit=crop&q=80&w=2000"
        alt="Purple flower background"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-primary/80 mix-blend-multiply opacity-90"></div>
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl text-white">
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
          Get 20% Off by Subscribing to our Newsletter Daily
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 bg-white/10 p-2 rounded-full backdrop-blur-sm border border-white/20">
          <input 
            type="email" 
            placeholder="Enter your email address to subscribe" 
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/70 px-6 py-3"
          />
          <button className="bg-white text-primary font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}
