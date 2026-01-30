import Link from "next/link";
import { ArrowRight, Truck, Award, Clock, Headphones } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full bg-white font-sans overflow-hidden">
        {/* Main Content Area */}
        <div className="pt-10 pb-20 px-8 md:px-24 lg:px-32 w-full max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
                
                {/* Text Content */}
                <div className="flex flex-col gap-6 z-10 relative items-center text-center md:items-start md:text-left">
                    <h3 className="text-xl md:text-3xl font-serif text-gray-800 tracking-wide">
                        Curated Blooms, Crafted Happiness
                    </h3>
                    {/* Main Headline - Massive Size */}
                    <div className="relative">
                        <h1 className="text-6xl md:text-[8rem] lg:text-[10rem] font-serif font-bold text-[#793998] leading-[0.9] md:leading-[0.8] tracking-tight md:-ml-1">
                            Flowers
                        </h1>
                    </div>
                    
                    <p className="text-gray-500 max-w-md leading-relaxed text-lg mt-4">
                        Discover the freshest blooms, handpicked to brighten your day. 
                        From romantic roses to vibrant lilies, we craft arrangements that speak from the heart.
                    </p>
                    
                    <div className="flex gap-4 mt-8 justify-center md:justify-start">
                        <Link href="/shop" className="px-8 md:px-10 py-3 md:py-4 bg-black text-white rounded-xl hover:bg-gray-800 transition font-bold uppercase text-xs md:text-sm tracking-wider shadow-lg">
                            Order Now
                        </Link>
                        <Link href="/about" className="px-8 md:px-10 py-3 md:py-4 bg-white border-2 border-gray-200 text-black rounded-xl hover:border-black transition font-bold uppercase text-xs md:text-sm tracking-wider">
                            Learn More
                        </Link>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative h-[350px] md:h-[700px] w-full flex items-center justify-end z-0">
                    <div className="relative w-full h-full md:scale-110 md:translate-x-10">
                         <Image 
                            src="/Hero_Flower.png" 
                            alt="Beautiful Purple Flower Bouquet"
                            fill
                            className="object-contain object-center drop-shadow-2xl"
                            priority
                        />
                    </div>
                </div>
            </div>
        </div>

      {/* Feature Strip - Full Width with Soft Background */}
      <div className="w-full bg-[#fdf4ff] py-16 px-8 md:px-24 lg:px-32">
          <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
            <FeatureItem 
                icon={<Truck className="w-10 h-10 text-primary stroke-[1.5]" />}
                title="Free Shipping"
                desc="On all orders over $99"
            />
            <FeatureItem 
                icon={<Award className="w-10 h-10 text-primary stroke-[1.5]" />}
                title="Fresh Flowers"
                desc="Direct from local farms"
            />
            <FeatureItem 
                icon={<Clock className="w-10 h-10 text-primary stroke-[1.5]" />}
                title="Fast Delivery"
                desc="Same day delivery available"
            />
            <FeatureItem 
                icon={<Headphones className="w-10 h-10 text-primary stroke-[1.5]" />}
                title="24/7 Support"
                desc="Dedicated support team"
            />
          </div>
      </div>
    </section>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="flex items-center sm:items-start gap-4 hover:-translate-y-1 transition duration-300">
            <div className="p-3 shrink-0">
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-primary text-lg uppercase tracking-wide mb-1">{title}</h4>
                <p className="text-gray-500 font-medium">{desc}</p>
            </div>
        </div>
    )
}
