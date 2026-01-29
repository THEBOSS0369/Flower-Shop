import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 md:px-12 bg-white flex flex-col-reverse md:flex-row items-center gap-12">
       {/* Text Side */}
       <div className="flex-1 space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 leading-tight">
            Why Choose For Your Flowers?
          </h2>
          <p className="text-gray-500 leading-relaxed">
            From easy ordering to reliable delivery, we make sending flowers a seamless experience. 
            Our customer satisfaction is our top priority, and we go the extra mile to make every occasion special.
          </p>
          <button className="px-8 py-3 bg-white border border-gray-300 text-black rounded-none hover:bg-gray-50 transition font-medium">
              Read More
          </button>
       </div>

       {/* Image Side */}
       <div className="flex-1 relative h-[400px] w-full max-w-md mx-auto">
         <Image 
            src="https://images.unsplash.com/photo-1563241527-3004b7be0fee?auto=format&fit=crop&q=80&w=800"
            alt="Bouquet of Tulips"
            fill
            className="object-cover rounded-3xl z-10"
         />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-100 rounded-full -z-0"></div>
       </div>
    </section>
  );
}
