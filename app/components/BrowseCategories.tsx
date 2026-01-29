import Image from "next/image";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Anniversary", image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=300" },
  { name: "Birthday", image: "https://images.unsplash.com/photo-1557002665-c54d5b78b5ce?auto=format&fit=crop&q=80&w=300" },
  { name: "Wedding", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=300" },
  { name: "Sympathy", image: "https://images.unsplash.com/photo-1596627008709-0d322b7537b8?auto=format&fit=crop&q=80&w=300" },
];

export default function BrowseCategories() {
  return (
    <section className="py-16 px-4 md:px-12 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-4">
          Browse By Occasion
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
             Find the perfect bouquet for every special moment in your life.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition"></div>
            </div>
             <div className="flex items-center justify-between px-2">
                <h3 className="font-bold text-lg text-gray-800">{cat.name}</h3>
                <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
