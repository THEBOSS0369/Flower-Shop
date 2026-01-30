import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import { Heart, Users, Leaf, Sparkles } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center">
        <Image 
            src="/Hero_Flower.png" // Reusing hero image or generic flower background
            alt="About Us Background"
            fill
            className="object-cover opacity-20"
        />
        <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6">Our Story</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Crafting emotions through petals and stems since 2010.
            </p>
        </div>
      </section>

      {/* The Story */}
      <section className="py-20 px-8 md:px-24 lg:px-32 max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="flex-1">
                  <h2 className="text-4xl font-serif text-gray-900 mb-6">Rooted in Passion</h2>
                  <p className="text-gray-500 leading-relaxed mb-6">
                      Our journey began with a simple love for nature's most beautiful creations. What started as a small garden experiment has blossomed into a full-scale floral design studio. We believe that flowers are more than just decorations; they are a language of emotion, capable of conveying love, sympathy, and celebration without uttering a single word.
                  </p>
                  <p className="text-gray-500 leading-relaxed">
                      Every arrangement we create is a testament to our dedication to artistry and quality. We work closely with local growers to source the freshest stems, ensuring that each bouquet that leaves our shop is a masterpiece of color, texture, and fragrance.
                  </p>
              </div>
              <div className="flex-1 relative h-[400px] w-full bg-gray-100 rounded-3xl overflow-hidden">
                   <Image 
                      src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2000&auto=format&fit=crop"
                      alt="Florist arranging flowers"
                      fill
                      className="object-cover"
                   />
              </div>
          </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#fdf4ff]">
          <div className="max-w-[1440px] mx-auto px-8 md:px-24 lg:px-32 text-center">
              <h2 className="text-4xl font-serif text-gray-900 mb-16">Why We Do What We Do</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                  {[
                      { icon: <Heart className="w-8 h-8"/>, title: "Made with Love", desc: "Every bouquet is handcrafted with care." },
                      { icon: <Leaf className="w-8 h-8"/>, title: "Locally Sourced", desc: "We support local growers and sustainable farms." },
                      { icon: <Sparkles className="w-8 h-8"/>, title: "Freshness Guaranteed", desc: "Flowers that last longer and smell sweeter." },
                      { icon: <Users className="w-8 h-8"/>, title: "Community First", desc: "Bringing smiles to our neighborhood." }
                  ].map((val, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-4">
                          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
                              {val.icon}
                          </div>
                          <h3 className="font-serif text-xl font-bold text-gray-900">{val.title}</h3>
                          <p className="text-gray-500 text-sm">{val.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Team */}
      <section className="py-20 px-8 md:px-24 lg:px-32 max-w-[1440px] mx-auto text-center">
          <h2 className="text-4xl font-serif text-gray-900 mb-4">Meet Our Florists</h2>
          <p className="text-gray-500 mb-16">The creative hands behind the beauty.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="group">
                  <div className="relative h-[350px] w-full rounded-2xl overflow-hidden mb-6 bg-gray-100">
                      <Image 
                          src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800"
                          alt="Sarah Jenkins"
                          fill
                          className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
                      />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-gray-900">Sarah Jenkins</h3>
                  <p className="text-primary uppercase text-xs tracking-wider font-bold">Lead Florist</p>
              </div>
              <div className="group">
                  <div className="relative h-[350px] w-full rounded-2xl overflow-hidden mb-6 bg-gray-100">
                      <Image 
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                          alt="Michael Chen"
                          fill
                          className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
                      />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-gray-900">Michael Chen</h3>
                  <p className="text-primary uppercase text-xs tracking-wider font-bold">Creative Director</p>
              </div>
              <div className="group">
                  <div className="relative h-[350px] w-full rounded-2xl overflow-hidden mb-6 bg-gray-100">
                      <Image 
                          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                          alt="Jessica Doe"
                          fill
                          className="object-cover grayscale group-hover:grayscale-0 transition duration-500"
                      />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-gray-900">Jessica Doe</h3>
                  <p className="text-primary uppercase text-xs tracking-wider font-bold">Floral Artist</p>
              </div>
          </div>
      </section>

      <Footer />
    </main>
  );
}
