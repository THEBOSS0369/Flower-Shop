import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Emily Wilson",
    role: "Customer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    text: "The bouquet I ordered was absolutely stunning! The flowers were fresh and arranged beautifully. Highly recommend!"
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "Customer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    text: "Excellent service and fast delivery. My wife loved the surprise. The quality of the roses was exceptional."
  },
  {
    id: 3,
    name: "Sarah Davis",
    role: "Customer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    text: "I've ordered multiple times and I'm never disappointed. They always go above and beyond to make it special."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 md:px-12 bg-background-alt">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
          Customer Testimonials
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          See what our happy customers have to say about us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm text-center transform transition duration-500 hover:-translate-y-2">
            <div className="flex justify-center mb-4 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed italic">"{t.text}"</p>
            
            <div className="flex flex-col items-center">
                <div className="relative w-14 h-14 rounded-full overflow-hidden mb-2 border-2 border-primary">
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <h4 className="font-bold text-gray-900">{t.name}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
