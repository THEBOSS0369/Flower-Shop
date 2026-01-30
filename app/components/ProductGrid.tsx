"use client";

import Image from "next/image";
import { useCart } from "../context/CartContext";
import { ShoppingBasket } from "lucide-react";

// Expanded product list for better demo
const products = [
    {
        id: 1,
        name: "Lavender Bliss",
        price: 45,
        oldPrice: 55,
        image: "https://media.istockphoto.com/id/187924242/photo/pink-and-mauve-rose-flower-bouquet-isolated-on-white-shadows.jpg?s=612x612&w=0&k=20&c=8csGdCWegX1DQzo4KAIljx5zJ_kMGS5v2Ye0qZvlvpc=",
        category: "Romance",
        isSold: false
    },
    {
        id: 2,
        name: "Pink Elegance",
        price: 60,
        oldPrice: 75,
        image: "https://images.unsplash.com/photo-1631416877446-d000f355d280?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA0fHxmbG93ZXIlMjBib3VxdWV0fGVufDB8MHwwfHx8MA%3D%3D",
        category: "Sympathy",
        isSold: false
    },
    {
        id: 3,
        name: "Sunny Delight",
        price: 35,
        oldPrice: 45,
        image: "https://images.unsplash.com/photo-1617208900022-99e26f29598b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjIyfHxmbG93ZXIlMjBib3VxdWV0fGVufDB8MHwwfHx8MA%3D%3D",
        category: "Birthday",
        isSold: false
    },
    {
        id: 4,
        name: "White Purity",
        price: 50,
        oldPrice: 65,
        image: "https://media.istockphoto.com/id/155357427/photo/bouquet.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZQQMp32H6tbjIbRtGJohn3nvMCuiuvYCZBdbIks6qKs=",
        category: "Wedding",
        isSold: false
    },
    {
        id: 5,
        name: "Red Velvet",
        price: 70,
        oldPrice: 90,
        image: "https://images.unsplash.com/photo-1645203456945-5090c1fe42ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODF8fHR1bGlwJTIwYm91cXVldHxlbnwwfDB8MHx8fDA%3D",
        category: "Romance",
        isSold: false
    },
    {
        id: 6,
        name: "Spring Awakening",
        price: 55,
        oldPrice: 65,
        image: "https://plus.unsplash.com/premium_photo-1676499654686-47fb4412f18a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fHR1bGlwJTIwYm91cXVldHxlbnwwfDB8MHx8fDA%3D",
        category: "Spring",
        isSold: false
    }
];

export default function ProductGrid() {
  const { addToCart } = useCart();

    const handleAddToCart = (e: React.MouseEvent, product: any) => {
        e.preventDefault(); // Prevent accidental navigation if we wrap in Link later
        addToCart(product);
        // alert removed, handled by context toast
    };

  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">Our Best Sellers</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Handpicked favorites that bring joy to every occasion.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
                <div key={product.id} className="group cursor-pointer">
                    <div className="relative h-[350px] w-full bg-gray-100 rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition">
                        <Image 
                            src={product.image} 
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                            {product.category}
                        </div>
                        
                        {/* Add to Cart Overlay */}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                            <button 
                                onClick={(e) => {
                                    handleAddToCart(e, product);
                                }}
                                className="bg-white text-black font-bold py-3 px-8 rounded-full transform translate-y-4 group-hover:translate-y-0 transition duration-300 hover:bg-primary hover:text-white shadow-xl flex items-center gap-2"
                            >
                                <ShoppingBasket className="w-5 h-5" />
                                Add to Cart
                            </button>
                        </div>
                    </div>
                    
                    <div className="space-y-1">
                        <h3 className="font-serif text-xl font-bold text-gray-900">{product.name}</h3>
                        <div className="flex items-center gap-3">
                             <span className="font-serif font-bold text-lg text-primary">${product.price}</span>
                             <span className="font-serif text-gray-400 line-through text-sm">${product.oldPrice}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
  );
}
