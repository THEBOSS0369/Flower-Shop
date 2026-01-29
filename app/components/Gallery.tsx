import Image from "next/image";

const images = [
    "https://plus.unsplash.com/premium_photo-1710787193520-74df05ed7736?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1709492256417-816ffcb88cc5?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1710011850790-337541cc02eb?q=80&w=2064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1507646871303-331b8f659227?q=80&w=1450&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

export default function Gallery() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
       <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
          Moments In Bloom, Flower Gallery
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Lorem ipsum dolor sit amet consectetur. Fringilla augue aenean sem sed. Cursus aenean scelerisque felis turpis lectus habitant sed placerat orci.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-10 gap-6 h-auto md:h-[600px]">
         
         {/* Left Large Vertical Image */}
         <div className="md:col-span-4 relative h-[400px] md:h-full rounded-2xl overflow-hidden group">
            <Image 
                src={images[0]} 
                alt="Field of flowers" 
                fill 
                className="object-cover transition duration-700 group-hover:scale-105" 
            />
         </div>

         {/* Right Side Column */}
         <div className="md:col-span-6 flex flex-col gap-6 h-full">
            
            {/* Top Horizontal Image */}
            <div className="relative h-[250px] md:h-[300px] flex-1 rounded-2xl overflow-hidden group">
                <Image 
                    src={images[1]} 
                    alt="Pink flowers detail" 
                    fill 
                    className="object-cover transition duration-700 group-hover:scale-105" 
                />
            </div>

            {/* Bottom Row Two Images */}
            <div className="grid grid-cols-2 gap-6 h-[200px] md:h-auto flex-1">
                 <div className="relative h-full rounded-2xl overflow-hidden group">
                    <Image 
                        src={images[2]} 
                        alt="Rose basket" 
                        fill 
                        className="object-cover transition duration-700 group-hover:scale-105" 
                    />
                </div>
                 <div className="relative h-full rounded-2xl overflow-hidden group">
                    <Image 
                        src={images[3]} 
                        alt="Purple crocus" 
                        fill 
                        className="object-cover transition duration-700 group-hover:scale-105" 
                    />
                </div>
            </div>

         </div>

      </div>
    </section>
  );
}
