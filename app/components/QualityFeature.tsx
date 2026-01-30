import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function QualityFeature() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
         
         {/* Image Side - Left */}
         <div className="flex-1 relative w-full flex justify-center md:justify-end">
             <div className="relative w-[80%] aspect-square">
                 <Image 
                    src="https://media.istockphoto.com/id/182837426/photo/multi-flower-wedding-bouqet-lying-on-side-with-isolated-background.jpg?s=612x612&w=0&k=20&c=atpHESdMRzPm1MV2cW6P5RuI0sA3xZJJYqbY8gdKNUM=" // Peony bouquet
                    alt="Bucket of fresh purple flowers"
                    fill
                    className="object-contain"
                 />
             </div>
         </div>
  
         {/* Text Side - Right */}
         <div className="flex-1 space-y-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-[1.15]">
              Always Flower Quality Is Our Priority
            </h2>
            <p className="text-gray-500 leading-relaxed text-lg">
              Lorem ipsum dolor sit amet consectetur. Fringilla augue aenean sem sed. Cursus aenean scelerisque felis turpis lectus habitant sed placerat orci. Nam nibh purus id ultrices. Gravida arcu orci amet ut quisque tincidunt.
            </p>
            
            <a href="#" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm border-b-2 border-primary pb-0.5 hover:text-primary-dark transition mt-2">
              Learn More <ArrowRight className="w-4 h-4" />
            </a>
         </div>
      </div>
    </section>
  );
}
