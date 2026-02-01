"use client";

import { useState } from "react";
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
  },
  {
    id: 4,
    name: "Cody Fisher",
    role: "Wedding Coordinator",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    text: "The bridal bouquets were breathtaking. Every detail was perfect, and the team was so easy to work with during the stressful planning phase."
  },
  {
    id: 5,
    name: "Esther Howard",
    role: "Hotel Manager",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150",
    text: "We order fresh flowers for our lobby every week. Guests constantly compliment the arrangements. They add such a touch of elegance to our space."
  },
  {
    id: 6,
    name: "Jenny Wilson",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=150",
    text: "Sent these to our top clients as holiday gifts. The feedback was overwhelming! Everyone loved the unique selection of blooms."
  },
  {
    id: 7,
    name: "Guy Hawkins",
    role: "Regular Customer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    text: "I've been buying flowers here for years. The freshness is unmatched, and the staff is always so helpful with recommendations."
  },
  {
    id: 8,
    name: "Kristin Watson",
    role: "Bride",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    text: "My wedding flowers were everything I dreamed of and more. They stayed fresh all day and looked amazing in photos!"
  },
  {
    id: 9,
    name: "Marvin McKinney",
    role: "Restaurant Owner",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150",
    text: "The centerpieces for our Valentine's Day dinner were spectacular. They really set the mood for the evening. Thank you!"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
        const index = (currentIndex + i) % testimonials.length;
        items.push(testimonials[index]);
    }
    return items;
  };

  const visibleTestimonials = getVisibleTestimonials();

  return (
    <section className="py-20 px-8 md:px-24 lg:px-32 bg-white">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
          Customer Testimonials
        </h2>
        <p className="text-gray-500 leading-relaxed text-lg max-w-2xl mx-auto italic">
            &quot;I ordered a bouquet for my anniversary and was absolutely blown away. The flowers were incredibly fresh and the arrangement was unlike anything I&apos;ve seen before. Truly a piece of art!&quot;
        </p>
      </div>

      {/* Slider Container */}
      <div className="relative">
        
        {/* Navigation Arrows */}
        <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition hidden lg:flex z-10 bg-white"
        >
             <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center hover:border-black transition hidden lg:flex z-10 bg-white"
        >
             <ArrowRight className="w-5 h-5 text-gray-700" />
        </button>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-0 md:px-12 transition-all duration-500 ease-in-out">
            {visibleTestimonials.map((t) => (
            <div key={t.id} className="text-center flex flex-col items-center animate-fadeIn">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6 text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>

                {/* Text */}
                <p className="text-gray-700 mb-8 leading-relaxed font-medium min-h-[100px] flex items-center justify-center">
                    &quot;{t.text}&quot;
                </p>
                
                {/* Profile */}
                <div className="flex flex-col items-center">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden mb-3 border-2 border-primary/20">
                        <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                    <h4 className="font-serif font-bold text-gray-900 text-lg mb-1">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.role}</p>
                </div>
            </div>
            ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-16 flex-wrap">
            {testimonials.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentIndex ? "bg-primary w-4" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                />
            ))}
        </div>

      </div>
    </section>
  );
}
