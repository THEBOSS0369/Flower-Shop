"use client";

import Image from "next/image";
import { useCart } from "../context/CartContext";
import { ShoppingBasket } from "lucide-react";
import Link from "next/link";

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
    <section className="py-20 px-8 md:px-20 lg:px-32 max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">Our Best Sellers</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Handpicked favorites that bring joy to every occasion.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
                <div key={product.id} className="bg-white rounded-[20px] border border-gray-100 p-4 transition-all duration-300 hover:shadow-lg group">
                    <Link href="/shop" className="block relative h-[280px] w-full rounded-2xl overflow-hidden mb-4 bg-gray-50 flex items-center justify-center">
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
                    </Link>

                    <div className="flex items-end justify-between px-1 pb-2">
                    <Link href="/shop">
                        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
                        <h3 className="font-serif text-xl text-gray-900 mb-1">{product.name}</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-gray-900 font-bold font-sans">${product.price.toFixed(2)}</span>
                            <span className="text-gray-400 text-sm line-through font-sans">${product.oldPrice.toFixed(2)}</span>
                        </div>
                    </Link>
                    
                    <button 
                        onClick={(e) => handleAddToCart(e, product)}
                        className="w-10 h-10 rounded-full flex items-center justify-center transition border bg-white border-gray-200 text-gray-400 hover:border-primary hover:text-primary hover:bg-primary/5 cursor-pointer z-20 relative"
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
