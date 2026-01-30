import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Header */}
      <div className="bg-[#fdf4ff] py-16 text-center">
        <h1 className="text-5xl font-serif text-primary mb-4">Get in Touch</h1>
        <p className="text-gray-500 max-w-xl mx-auto">We'd love to hear from you. Send us a message or visit our store.</p>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 md:px-24 lg:px-32 py-20 flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-10">
              <div>
                  <h3 className="text-2xl font-serif text-gray-900 mb-6">Store Information</h3>
                  <div className="space-y-6">
                      <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <MapPin className="w-5 h-5" />
                          </div>
                          <div>
                              <h4 className="font-bold text-gray-900 mb-1">Visit Us</h4>
                              <p className="text-gray-500 text-sm">123 Floral Avenue, <br/>Garden City, NY 11530</p>
                          </div>
                      </div>

                      <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <Phone className="w-5 h-5" />
                          </div>
                          <div>
                              <h4 className="font-bold text-gray-900 mb-1">Call Us</h4>
                              <p className="text-gray-500 text-sm">+1 (555) 123-4567</p>
                              <p className="text-gray-500 text-sm">+1 (555) 987-6543</p>
                          </div>
                      </div>

                      <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <Mail className="w-5 h-5" />
                          </div>
                          <div>
                              <h4 className="font-bold text-gray-900 mb-1">Email Us</h4>
                              <p className="text-gray-500 text-sm">hello@flowersandco.com</p>
                              <p className="text-gray-500 text-sm">support@flowersandco.com</p>
                          </div>
                      </div>
                      
                      <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                              <Clock className="w-5 h-5" />
                          </div>
                          <div>
                              <h4 className="font-bold text-gray-900 mb-1">Opening Hours</h4>
                              <p className="text-gray-500 text-sm">Mon - Fri: 8:00 AM - 8:00 PM</p>
                              <p className="text-gray-500 text-sm">Sat - Sun: 9:00 AM - 6:00 PM</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>

          {/* Contact Form */}
          <div className="flex-1 bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-sm">
              <h3 className="text-2xl font-serif text-gray-900 mb-6">Send a Message</h3>
              <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700">First Name</label>
                          <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition placeholder:text-gray-400" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                          <label className="text-sm font-bold text-gray-700">Last Name</label>
                          <input type="text" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition placeholder:text-gray-400" placeholder="Doe" />
                      </div>
                  </div>
                  
                  <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Email Address</label>
                      <input type="email" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition placeholder:text-gray-400" placeholder="john@example.com" />
                  </div>
                  
                  <div className="space-y-2">
			<label className="text-sm font-bold text-gray-700">Subject</label>
			<select defaultValue="" className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition text-gray-400">
				<option value="" disabled>Select a subject</option>
				<option className="text-gray-900">General Inquiry</option>
				<option className="text-gray-900">Order Support</option>
				<option className="text-gray-900">Custom Arrangement</option>
				<option className="text-gray-900">Wedding/Event</option>
			</select>
		</div>

                  <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Message</label>
                      <textarea rows={5} className="w-full border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition placeholder:text-gray-400" placeholder="How can we help you?"></textarea>
                  </div>

                  <button className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-primary-dark transition shadow-lg hover:shadow-xl">
                      Send Message
                  </button>
              </form>
          </div>
      </div>
      
      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-200 w-full relative">
         <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-gray-400 font-bold text-xl flex flex-col items-center gap-2">
                 <MapPin className="w-8 h-8" />
                 <span>Map Visualization Placeholder</span>
             </div>
         </div>
         {/* If we had a real map API, it would go here */}
      </section>

      <Footer />
    </main>
  );
}
