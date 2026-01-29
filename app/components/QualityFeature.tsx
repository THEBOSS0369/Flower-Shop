import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function QualityFeature() {
  return (
    <section className="py-20 px-4 md:px-12 bg-white flex flex-col md:flex-row items-center gap-12">
       {/* Image Side */}
       <div className="flex-1 relative h-[400px] w-full max-w-md mx-auto">
         <Image 
            src="https://images.unsplash.com/photo-1599598425947-759b43e8c95a?auto=format&fit=crop&q=80&w=800"
            alt="Flower Quality"
            fill
            className="object-cover rounded-3xl z-10"
         />
         <div className="absolute top-4 -left-4 w-full h-full border-2 border-primary/20 rounded-3xl -z-0"></div>
       </div>

       {/* Text Side */}
       <div className="flex-1 space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 leading-tight">
            Always Flower Quality is Our Priority
          </h2>
          <p className="text-gray-500 leading-relaxed">
            We source our flowers directly from the best farms to ensure they arrive fresh and vibrant. 
            Our quality control process guarantees that every petal meets our high standards of perfection.
          </p>
          <a href="#" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
            More About Us <ArrowUpRight className="w-4 h-4" />
          </a>
       </div>
    </section>
  );
}
