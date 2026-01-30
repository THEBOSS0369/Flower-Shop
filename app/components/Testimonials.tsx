import Image from "next/image";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Brooklyn Simmons",
    role: "Event Planner",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    text: "Absolutely stunning arrangements! I use them for all my corporate events and the quality is consistently top-notch. The flowers last for over a week, which is unheard of."
  },
  {
    id: 2,
    name: "Leslie Alexander",
    role: "Interior Designer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    text: "The 'Pink Romance' bouquet completely transformed my dining room. The colors are so vibrant and the scent filled the entire house. Highly recommended!"
  },
  {
    id: 3,
    name: "Ronald Richards",
    role: "Happy Customer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    text: "Ordered a last-minute gift for my wife and they delivered on the same day! She was in tears of joy. Excellent service and beautiful packaging."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
          Customer Testimonials
        </h2>
        <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto italic">
            "I ordered a bouquet for my anniversary and was absolutely blown away. The flowers were incredibly fresh and the arrangement was unlike anything I've seen before. Truly a piece of art!"
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative">
        
        {/* Navigation Arrows */}
        <button className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition hidden lg:flex">
             <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <button className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition hidden lg:flex">
             <ArrowRight className="w-5 h-5 text-gray-700" />
        </button>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-0 md:px-12">
            {testimonials.map((t) => (
            <div key={t.id} className="text-center flex flex-col items-center">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6 text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>

                {/* Text */}
                <p className="text-gray-700 mb-8 leading-relaxed font-medium">
                    {t.text}
                </p>
                
                {/* Profile */}
                <div className="flex flex-col items-center">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden mb-3">
                        <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                    <h4 className="font-serif font-bold text-gray-900 text-lg mb-1">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.role}</p>
                </div>
            </div>
            ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-16">
            <button className="w-2.5 h-2.5 rounded-full bg-primary"></button>
            <button className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition"></button>
            <button className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition"></button>
            <button className="w-2.5 h-2.5 rounded-full bg-gray-300 hover:bg-gray-400 transition"></button>
        </div>

      </div>
    </section>
  );
}
