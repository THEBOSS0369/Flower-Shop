import Image from "next/image";

const categories = [
  { 
      name: "New Arrival", 
      subtitle: "Always new",
      image: "/Ocassion/Ocassion_Flower_1.png"
  },
  { 
      name: "Birthday Gifts", 
      subtitle: "Gift for you",
      image: "/Ocassion/Ocassion_Flower_2.png"
  },
  { 
      name: "Room Flower", 
      subtitle: "Fresh room",
      image: "/Ocassion/Ocassion_FLower_3.png"
  },
  { 
      name: "Bucket Wedding", 
      subtitle: "Wedding bundling",
      image: "/Ocassion/Ocassion_Flower_4.png"
  },
];

export default function BrowseCategories() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
          Browse By Occasion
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
