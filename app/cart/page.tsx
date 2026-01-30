"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const { cartItems, removeFromCart, cartTotal, clearCart } = useCart();
  const [isCheckout, setIsCheckout] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Simulate API call
      setTimeout(() => {
          clearCart();
          setIsSuccess(true);
      }, 1000);
  };

  if (isSuccess) {
      return (
          <main className="min-h-screen bg-gray-50">
              <Navbar />
              <div className="max-w-4xl mx-auto px-4 py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 animate-in zoom-in duration-300">
                      <ShoppingBag className="w-10 h-10" />
                  </div>
                  <h1 className="text-4xl font-serif text-gray-900 mb-4">Order Received!</h1>
                  <p className="text-gray-500 max-w-md mx-auto mb-8 text-lg">
                      Thank you for your order. We have received your request and will contact you shortly via email or phone to arrange payment and delivery details.
                  </p>
                  <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-dark transition shadow-lg">
                      Continue Shopping
                  </Link>
              </div>
              <Footer />
          </main>
      );
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="max-w-[1440px] mx-auto px-8 md:px-24 lg:px-32 py-12">
        <h1 className="text-4xl font-serif text-gray-900 mb-12">Your Cart</h1>
        
        {cartItems.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl">
                <p className="text-gray-500 mb-6 text-xl">Your cart is currently empty.</p>
                <Link href="/shop" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                    Browse Flowers <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        ) : (
            <div className="flex flex-col lg:flex-row gap-16">
                
                {/* Cart Items List */}
                <div className="flex-1 space-y-6">
                    {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-6 p-4 border border-gray-100 rounded-2xl hover:shadow-sm transition bg-white items-center">
                             <div className="w-24 h-24 bg-gray-100 rounded-xl relative overflow-hidden shrink-0">
                                 {/* Assuming item.image is available, using placeholder if generic object */}
                                 <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                             </div>
                             <div className="flex-1">
                                 <h3 className="font-serif text-xl font-bold text-gray-900">{item.name}</h3>
                                 <p className="text-primary font-bold">${item.price}</p>
                                 <p className="text-gray-500 text-sm mt-1">Quantity: {item.quantity}</p>
                             </div>
                             <button 
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                             >
                                 <Trash2 className="w-5 h-5" />
                             </button>
                        </div>
                    ))}
                </div>

                {/* Checkout Sidebar */}
                <div className="lg:w-[400px]">
                    <div className="bg-gray-50 p-8 rounded-3xl sticky top-24">
                        <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">Order Summary</h3>
                        
                        <div className="flex justify-between mb-4 text-gray-600">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-8 text-xl font-bold text-gray-900 border-t border-gray-200 pt-4">
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>

                        {!isCheckout ? (
                            <button 
                                onClick={() => setIsCheckout(true)}
                                className="w-full bg-black text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition shadow-lg"
                            >
                                Proceed to Checkout
                            </button>
                        ) : (
                            <form onSubmit={handleCheckoutSubmit} className="space-y-4 animate-in fade-in slide-in-from-bottom-5">
                                <h4 className="font-bold text-gray-900 mb-2">Contact Details</h4>
                                <input required type="text" placeholder="Full Name" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary placeholder:text-gray-400" />
                                <input required type="email" placeholder="Email" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary placeholder:text-gray-400" />
                                <input required type="tel" placeholder="Phone Number" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary placeholder:text-gray-400" />
                                <textarea required rows={2} placeholder="Delivery Address" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-primary placeholder:text-gray-400"></textarea>
                                
                                <div className="bg-yellow-50 p-4 rounded-lg text-sm text-yellow-800 mb-4">
                                    <strong>Note:</strong> Payment will be collected via phone/email after order confirmation.
                                </div>

                                <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-dark transition shadow-lg">
                                    Place Order
                                </button>
                                <button 
                                    type="button" 
                                    onClick={() => setIsCheckout(false)}
                                    className="w-full text-gray-500 font-medium py-2 hover:text-gray-700 text-sm"
                                >
                                    Cancel
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
