import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
       <div className="flex flex-col-reverse md:flex-row items-center gap-16 md:gap-24">
          
          {/* Text Side - Left */}
          <div className="flex-1 space-y-6 text-center md:text-left">
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-[1.15]">
               Why Choose Us For Your Flowers?
             </h2>
             <p className="text-gray-500 leading-relaxed mb-8">
            We source our flowers directly from sustainable farms to ensure every petal is perfect. 
            Our expert florists handcraft each bouquet with passion and precision, guaranteeing 
            that your gesture of love arrives fresh and beautiful, every single time.
          </p>
             <Link href="/about" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm border-b-2 border-primary pb-0.5 hover:text-primary-dark transition mt-2">
               Learn More <ArrowRight className="w-4 h-4" />
             </Link>
          </div>
 
          {/* Image Side - Right */}
          <div className="flex-1 relative w-full flex justify-center md:justify-start">
              <div className="relative w-[80%] aspect-square">
                <Image 
                   src="/Choose_Flower.png" 
                   alt="Bouquet of pink flowers"
                   fill
                   className="object-contain" // Using object-contain to match the isolated look
                />
              </div>
          </div>
       </div>
    </section>
  );
}
