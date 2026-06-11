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
    <div className="bg-light">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="pt-5 mt-5">
        <Hero />
      </section>

      {/* SEARCH BAR */}
      <section className="container my-5">
        <SearchBar />
      </section>

      {/* FEATURED CARS */}
      <section className="container my-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold">Featured Cars</h2>
          <p className="text-muted">
            Explore our top-rated vehicles
          </p>
        </div>
        <FeaturedCars />
      </section>

      {/* BRANDS */}
      <section className="bg-white py-5">
        <div className="container text-center mb-4">
          <h2 className="fw-bold">Popular Brands</h2>
          <p className="text-muted">
            Trusted car manufacturers
          </p>
        </div>
        <BrandsSection />
      </section>

      {/* WHY CHOOSE US */}
      <section className="container my-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold">Why Choose AutoHub</h2>
        </div>
        <WhyChooseUs />
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center mb-4">
          <h2 className="fw-bold">What Our Clients Say</h2>
        </div>
        <Testimonials />
      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
};

export default Home;