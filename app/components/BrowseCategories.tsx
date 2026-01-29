import Image from "next/image";

const categories = [
  { 
      name: "New Arrival", 
      subtitle: "Always new",
      image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=300" // Mixed flowers
  },
  { 
      name: "Birthday Gifts", 
      subtitle: "Gift for you",
      image: "https://images.unsplash.com/photo-1582794543139-8ac92a9ab4d9?auto=format&fit=crop&q=80&w=300" // Tulips
  },
  { 
      name: "Room Flower", 
      subtitle: "Fresh room",
      image: "https://images.unsplash.com/photo-1596627008709-0d322b7537b8?auto=format&fit=crop&q=80&w=300" // White flowers
  },
  { 
      name: "Bucket Wedding", 
      subtitle: "Wedding bundling",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=300" // Roses/Wedding
  },
];

export default function BrowseCategories() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
          Browse By Occasion & Type
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
             Find the perfect bouquet for every special moment in your life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, idx) => (
          <div key={idx} className="group cursor-pointer bg-[#f0f0f0] rounded-3xl p-8 flex items-center justify-between h-[200px] relative overflow-hidden transition-transform hover:-translate-y-1">
            
            {/* Text Content */}
            <div className="relative z-10">
                <p className="text-gray-500 mb-2 font-medium">{cat.subtitle}</p>
                <h3 className="font-serif font-bold text-3xl text-gray-900 leading-tight">
                    {cat.name.split(" ").map((word, i) => (
                        <span key={i} className="block">{word}</span>
                    ))}
                </h3>
            </div>

            {/* Image */}
            <div className="absolute right-0 bottom-0 top-0 w-1/2 md:w-[45%]">
               <div className="relative w-full h-full">
                <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-contain object-bottom scale-120 translate-y-4 group-hover:scale-125 transition duration-700"
                />
               </div>
            </div>
            
          </div>
        ))}
      </div>
    </section>
  );
}
