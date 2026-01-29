import Image from "next/image";
import { ShoppingCart, Heart } from "lucide-react";

const products = [
  { id: 1, name: "Fresh Foam", price: 70, image: "https://images.unsplash.com/photo-1588091749005-4c07a97210db?auto=format&fit=crop&q=80&w=400", tag: "Sale" },
  { id: 2, name: "Velvet Love", price: 85, image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "Spring Wish", price: 65, image: "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&q=80&w=400", tag: "New" },
  { id: 4, name: "Summer Joy", price: 55, image: "https://images.unsplash.com/photo-1563241527-3004b7be0fee?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "Golden Hour", price: 90, image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400" },
  { id: 6, name: "Purple Haze", price: 75, image: "https://images.unsplash.com/photo-1550920405-b01ce399435b?auto=format&fit=crop&q=80&w=400", tag: "Best Seller" },
];

export default function ProductGrid() {
  return (
    <section className="py-16 px-4 md:px-12 bg-background-alt">
      <div className="flex items-end justify-between mb-10">
        <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-2">
                Our Best Sellers
            </h2>
            <p className="text-gray-500">Pick your favorite from our top collection</p>
        </div>
        <button className="hidden md:block text-primary font-bold hover:underline">
            View All Products
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-3xl shadow-sm hover:shadow-xl transition duration-300 group relative">
            
            {/* Tag */}
            {product.tag && (
                <span className="absolute top-6 left-6 z-10 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.tag}
                </span>
            )}

            {/* Image Area */}
            <div className="relative h-[300px] w-full rounded-2xl overflow-hidden mb-6 bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
              />
              
              {/* Overlay Buttons */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 translate-y-20 group-hover:translate-y-0 transition duration-300 opacity-0 group-hover:opacity-100">
                <button className="bg-white p-3 rounded-full text-gray-800 hover:text-white hover:bg-primary transition shadow-lg">
                    <ShoppingCart className="w-5 h-5" />
                </button>
                <button className="bg-white p-3 rounded-full text-gray-800 hover:text-white hover:bg-secondary transition shadow-lg">
                    <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Details */}
            <div className="flex items-center justify-between px-2">
              <div>
                <h3 className="font-bold text-xl text-gray-900 mb-1">{product.name}</h3>
                <p className="text-primary font-bold text-lg">${product.price.toFixed(2)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center md:hidden">
        <button className="text-primary font-bold hover:underline">
            View All Products
        </button>
      </div>
    </section>
  );
}
