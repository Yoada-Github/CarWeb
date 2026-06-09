import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FeaturedCars from "../components/FeaturedCars";
import BrandsSection from "../components/BrandsSection";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchBar />
      <FeaturedCars />
      <BrandsSection />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </>
  );
};

export default Home;