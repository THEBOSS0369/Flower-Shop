import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrowseCategories from "./components/BrowseCategories";
import ProductGrid from "./components/ProductGrid";
import Newsletter from "./components/Newsletter";
import QualityFeature from "./components/QualityFeature";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <BrowseCategories />
      <ProductGrid />
      <Newsletter />
      <QualityFeature />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <BlogSection />
      <Footer />
    </main>
  );
}
