import Image from "next/image";

const images = [
    "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1563241527-3004b7be0fee?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1490750967868-58cb75069ed6?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1596627008709-0d322b7537b8?auto=format&fit=crop&q=80&w=600",
];

export default function Gallery() {
  return (
    <section className="py-20 px-4 md:px-12 bg-white">
       <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
          Moments in Bloom, Flower Gallery
        </h2>
        <p className="text-gray-500">
          A glimpse into our world of floral artistry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
         {/* Custom Grid Layout ensuring it looks nice */}
         <div className="relative h-full col-span-1 lg:col-span-1 row-span-2 rounded-2xl overflow-hidden">
            <Image src={images[0]} alt="Gallery 1" fill className="object-cover hover:scale-105 transition duration-700" />
         </div>
         <div className="flex flex-col gap-4 col-span-1 lg:col-span-2 h-full">
            <div className="relative flex-1 rounded-2xl overflow-hidden">
                <Image src={images[1]} alt="Gallery 2" fill className="object-cover hover:scale-105 transition duration-700" />
            </div>
            <div className="flex flex-1 gap-4">
                 <div className="relative flex-1 rounded-2xl overflow-hidden">
                    <Image src={images[2]} alt="Gallery 3" fill className="object-cover hover:scale-105 transition duration-700" />
                </div>
                 <div className="relative flex-1 rounded-2xl overflow-hidden">
                    <Image src={images[3]} alt="Gallery 4" fill className="object-cover hover:scale-105 transition duration-700" />
                </div>
            </div>
         </div>
         <div className="relative h-full col-span-1 lg:col-span-1 row-span-2 rounded-2xl overflow-hidden hidden lg:block">
             <Image src={images[4]} alt="Gallery 5" fill className="object-cover hover:scale-105 transition duration-700" />
         </div>
      </div>
    </section>
  );
}
