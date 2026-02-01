"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import { ShoppingBasket, Search, Filter } from "lucide-react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useState, useMemo } from "react";

// Extended product list for the shop page
const products = [
  { id: 1, name: "Pink Romance", price: 67.00, oldPrice: 78.00, image: "https://media.istockphoto.com/id/187924242/photo/pink-and-mauve-rose-flower-bouquet-isolated-on-white-shadows.jpg?s=612x612&w=0&k=20&c=8csGdCWegX1DQzo4KAIljx5zJ_kMGS5v2Ye0qZvlvpc=", isSold: false, category: "Gift Box" },
  { id: 2, name: "Summer Joy", price: 55.00, oldPrice: 65.00, image: "https://images.unsplash.com/photo-1631416877446-d000f355d280?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxmbG93ZXIlMjBib3VxdWV0fGVufDB8MHwwfHx8MA%3D%3D", isSold: false, category: "Fresh Room" },
  { id: 3, name: "Pure Elegance", price: 89.00, oldPrice: 99.00, image: "https://images.unsplash.com/photo-1617208900022-99e26f29598b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjIyfHxmbG93ZXIlMjBib3VxdWV0fGVufDB8MHwwfHx8MA%3D%3D", isSold: true, category: "Wedding" },
  { id: 4, name: "Bridal Bliss", price: 120.00, oldPrice: 150.00, image: "https://media.istockphoto.com/id/155357427/photo/bouquet.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZQQMp32H6tbjIbRtGJohn3nvMCuiuvYCZBdbIks6qKs=", isSold: false, category: "Wedding" },
  { id: 5, name: "Tulip Mania", price: 45.00, oldPrice: 55.00, image: "https://images.unsplash.com/photo-1645203456945-5090c1fe42ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODF8fHR1bGlwJTIwYm91cXVldHxlbnwwfDB8MHx8fDA%3D", isSold: false, category: "Fresh Room" },
  { id: 6, name: "Spring Whimsy", price: 60.00, oldPrice: 70.00, image: "https://plus.unsplash.com/premium_photo-1676499654686-47fb4412f18a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fHR1bGlwJTIwYm91cXVldHxlbnwwfDB8MHx8fDA%3D", isSold: true, category: "Gift Box" }
];

export default function Shop() {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Flowers");
  const [priceRange, setPriceRange] = useState(200);

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
      e.preventDefault();
      e.stopPropagation();
      addToCart(product);
      // alert removed, handled by context toast
  };

  const filteredProducts = useMemo(() => {
      return products.filter(product => {
          const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesCategory = selectedCategory === "All Flowers" || product.category === selectedCategory;
          const matchesPrice = product.price <= priceRange;
          return matchesSearch && matchesCategory && matchesPrice;
      });
  }, [searchQuery, selectedCategory, priceRange]);

  const categories = ["All Flowers", "Fresh Room", "Gift Box", "Wedding", "Occasion"];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header */}
      <div className="bg-[#fdf4ff] py-16 text-center">
        <h1 className="text-5xl font-serif text-primary mb-4">Shop Our Collection</h1>
        <p className="text-gray-500 max-w-xl mx-auto">Explore our wide range of handcrafted bouquets, perfect for any occasion.</p>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 md:px-12 py-16 flex flex-col md:flex-row gap-12">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-1/4 space-y-8">
            {/* Search */}
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Search flowers..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-primary placeholder:text-gray-500 text-gray-900"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            </div>

            {/* Categories */}
            <div>
                <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
                    <Filter className="w-5 h-5" /> Categories
                </h3>
                <div className="space-y-3">
                    {categories.map((cat) => (
                        <div 
                            key={cat} 
                            onClick={() => setSelectedCategory(cat)}
                            className="flex items-center gap-3 group cursor-pointer"
                        >
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${selectedCategory === cat ? "border-primary" : "border-gray-300 group-hover:border-primary"}`}>
                                {selectedCategory === cat && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                            </div>
                            <span className={`${selectedCategory === cat ? "text-primary font-bold" : "text-gray-600 group-hover:text-primary transition"}`}>{cat}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div>
                 <h3 className="font-serif text-xl font-bold mb-4 text-gray-900">Max Price: ${priceRange}</h3>
                 <input 
                    type="range" 
                    min="0" 
                    max="200" 
                    value={priceRange} 
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer" 
                 />
                 <div className="flex justify-between text-sm text-gray-500 mt-2">
                     <span>$0</span>
                     <span>$200+</span>
                 </div>
            </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
            {filteredProducts.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">No flowers found matching your filters.</p>
                    <button 
                        onClick={() => {setSearchQuery(""); setSelectedCategory("All Flowers"); setPriceRange(200);}}
                        className="mt-4 text-primary font-bold hover:underline"
                    >
                        Clear Filters
                    </button>
                </div>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                <Link href="#" key={product.id} className="bg-white rounded-[20px] border border-gray-100 p-4 transition-all duration-300 hover:shadow-lg group">
                    <div className="relative h-[280px] w-full rounded-2xl overflow-hidden mb-4 bg-gray-50 flex items-center justify-center">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover object-center hover:scale-105 transition duration-500"
                        />
                         {product.isSold && (
                             <div className="absolute top-4 right-4 bg-primary text-white text-xs px-2 py-1 rounded">
                                 Best Seller
                             </div>
                         )}
                    </div>

                    <div className="flex items-end justify-between px-1 pb-2">
                    <div>
                        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
                        <h3 className="font-serif text-xl text-gray-900 mb-1">{product.name}</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-900 font-bold font-sans">${product.price.toFixed(2)}</span>
                            <span className="text-gray-400 text-sm line-through font-sans">${product.oldPrice.toFixed(2)}</span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={(e) => handleAddToCart(e, product)}
                        className="w-10 h-10 rounded-full flex items-center justify-center transition border bg-white border-gray-200 text-gray-400 hover:border-primary hover:text-primary hover:bg-primary/5"
                    >
                        <ShoppingBasket className="w-5 h-5" />
                    </button>
                    </div>
                </Link>
                ))}
            </div>
            )}
             
             {/* Pagination */}
             {filteredProducts.length > 0 && (
             <div className="mt-12 flex justify-center gap-2">
                 {[1].map((page) => (
                     <button key={page} className={`w-10 h-10 rounded-full flex items-center justify-center transition border ${page === 1 ? "bg-primary text-white border-primary" : "bg-white text-gray-600 border-gray-200 hover:border-primary"}`}>
                         {page}
                     </button>
                 ))}
             </div>
             )}
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
