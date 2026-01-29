import Image from "next/image";
import { ShoppingBasket } from "lucide-react";

const products = [
  { id: 1, name: "Fresh Room", price: 67.00, oldPrice: 78.00, image: "https://images.unsplash.com/photo-1588091749005-4c07a97210db?auto=format&fit=crop&q=80&w=400", isSold: false },
  { id: 2, name: "Fresh Room", price: 67.00, oldPrice: 78.00, image: "https://images.unsplash.com/photo-1599733589146-243ee7d4d420?auto=format&fit=crop&q=80&w=400", isSold: false },
  { id: 3, name: "Fresh Room", price: 67.00, oldPrice: 78.00, image: "https://images.unsplash.com/photo-1563241527-3004b7be0fee?auto=format&fit=crop&q=80&w=400", isSold: true }, // Highlighted cart example
  { id: 4, name: "Fresh Room", price: 67.00, oldPrice: 78.00, image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=400", isSold: false },
  { id: 5, name: "Fresh Room", price: 67.00, oldPrice: 78.00, image: "https://images.unsplash.com/photo-1550920405-b01ce399435b?auto=format&fit=crop&q=80&w=400", isSold: false },
  { id: 6, name: "Fresh Room", price: 67.00, oldPrice: 78.00, image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=400", isSold: true },
];

export default function ProductGrid() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
            Browse By Bouquet Type
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Fringilla augue aenean sem sed. Cursus aenean scelerisque felis turpis lectus habitant sed placerat orci.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button className="px-8 py-2 rounded-full bg-primary text-white font-medium shadow-md transition hover:opacity-90">
            New Arrival
        </button>
        <button className="px-8 py-2 rounded-full bg-white border border-gray-200 text-gray-600 font-medium hover:border-primary hover:text-primary transition">
            Gift Box
        </button>
        <button className="px-8 py-2 rounded-full bg-white border border-gray-200 text-gray-600 font-medium hover:border-primary hover:text-primary transition">
            Bucket
        </button>
        <button className="px-8 py-2 rounded-full bg-white border border-gray-200 text-gray-600 font-medium hover:border-primary hover:text-primary transition">
            Bundling Package
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-[20px] border border-gray-100 p-4 transition-all duration-300 hover:shadow-lg group">
            
            {/* Image Container with Badge */}
            <div className="relative h-[280px] w-full rounded-2xl overflow-hidden mb-4 bg-gray-50 flex items-center justify-center">
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-[#ff0000] text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider rounded-sm z-10">
                    New
                </div>
                
                <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="object-contain h-full w-auto hover:scale-105 transition duration-500"
                />
            </div>

            {/* Product Details Row */}
            <div className="flex items-end justify-between px-1 pb-2">
              <div>
                <h3 className="font-serif text-xl text-gray-900 mb-1">{product.name}</h3>
                <div className="flex items-center gap-2">
                    <span className="text-gray-900 font-bold font-sans">${product.price.toFixed(2)}</span>
                    <span className="text-gray-400 text-sm line-through font-sans">${product.oldPrice.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Cart Button */}
              <button 
                className={`w-10 h-10 rounded-full flex items-center justify-center transition border ${
                    product.isSold 
                    ? "bg-primary border-primary text-white shadow-md hover:bg-primary-dark" 
                    : "bg-white border-gray-200 text-gray-400 hover:border-primary hover:text-primary"
                }`}
              >
                  <ShoppingBasket className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
