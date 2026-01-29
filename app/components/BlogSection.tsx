import Image from "next/image";
import { Calendar } from "lucide-react";

const blogs = [
  {
    id: 1,
    title: "The Art of Flower Arrangements",
    date: "May 12, 2024",
    image: "https://images.unsplash.com/photo-1545529468-42764ef8c85f?auto=format&fit=crop&q=80&w=400",
    desc: "Learn the basic principles of arranging flowers like a pro in your own home."
  },
  {
    id: 2,
    title: "Best Flowers for Every Season",
    date: "June 05, 2024",
    image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?auto=format&fit=crop&q=80&w=400",
    desc: "Discover which blooms thrive in each season and how to care for them properly."
  },
  {
    id: 3,
    title: "Caring for Your Bouquet",
    date: "July 20, 2024",
    image: "https://images.unsplash.com/photo-1520302630591-a6e3b0db0527?auto=format&fit=crop&q=80&w=400",
    desc: "Simple tips and tricks to keep your cut flowers fresh for longer."
  }
];

export default function BlogSection() {
  return (
    <section className="py-20 px-4 md:px-12 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-800 mb-4">
          Our Latest Blogs
        </h2>
        <p className="text-gray-500">
           Stay updated with our latest news and floral tips.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div key={blog.id} className="group cursor-pointer">
            <div className="relative h-60 w-full rounded-2xl overflow-hidden mb-6">
               <Image 
                src={blog.image} 
                alt={blog.title} 
                fill 
                className="object-cover group-hover:scale-105 transition duration-500" 
               />
               <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center gap-1 backdrop-blur-sm">
                   <Calendar className="w-3 h-3 text-primary" /> {blog.date}
               </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition mb-2">
                {blog.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {blog.desc}
            </p>
            <button className="text-primary font-bold text-sm uppercase tracking-wide hover:underline">
                Read More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
