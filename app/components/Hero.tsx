import { ArrowRight, Truck, Award, Clock, Headphones } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full pt-8 pb-16 px-4 md:px-12 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col gap-6 z-10">
          <h3 className="text-xl md:text-2xl font-serif italic text-gray-600">
            Curated Blooms, Crafted Happiness
          </h3>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-primary leading-tight">
            Flowers
          </h1>
          <p className="text-gray-500 max-w-md leading-relaxed">
            Discover a wide collection of fresh, hand-picked flowers for every occasion. 
            We bring nature's beauty directly to your doorstep with love and care.
          </p>
          
          <div className="flex gap-4 mt-4">
            <button className="px-8 py-3 bg-black text-white rounded-none hover:bg-gray-800 transition font-medium">
              Shop Now
            </button>
            <button className="px-8 py-3 bg-white border border-gray-300 text-black rounded-none hover:bg-gray-50 transition font-medium">
              Learn More
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-[400px] md:h-[500px] w-full bg-pink-50/50 rounded-3xl overflow-hidden flex items-center justify-center">
             {/* Using a placeholder image for now, user said "u can import the images froma library that u want" 
                I'll use a high quality Unsplash URL for flowers. */}
            <Image 
                src="https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=1000&auto=format&fit=crop" 
                alt="Beautiful Purple Flower Bouquet"
                fill
                className="object-cover object-center"
                priority
            />
        </div>
      
      </div>

      {/* Feature Strip */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-10">
        <FeatureItem 
            icon={<Truck className="w-6 h-6 text-primary" />}
            title="Free Shipping"
            desc="On all orders over $99"
        />
        <FeatureItem 
            icon={<Award className="w-6 h-6 text-primary" />}
            title="Fresh Flowers"
            desc="Direct from local farms"
        />
        <FeatureItem 
            icon={<Clock className="w-6 h-6 text-primary" />}
            title="Fast Delivery"
            desc="Same day delivery available"
        />
         <FeatureItem 
            icon={<Headphones className="w-6 h-6 text-primary" />}
            title="24/7 Support"
            desc="Dedicated support team"
        />
      </div>
    </section>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-full">
                {icon}
            </div>
            <div>
                <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
                <p className="text-xs text-gray-500 mt-1">{desc}</p>
            </div>
        </div>
    )
}
