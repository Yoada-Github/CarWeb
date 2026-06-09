import { Link } from "react-router-dom";
import heroCar from "../assets/react.svg";

const Hero = () => {
  return (
    <section className="bg-slate-950 text-white min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side */}
          <div>
            <span className="bg-red-600 px-4 py-2 rounded-full text-sm font-medium">
              Premium Car Marketplace
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-6">
              Find Your
              <span className="text-red-500"> Dream Car </span>
              Today
            </h1>

            <p className="text-gray-300 mt-6 text-lg">
              Browse hundreds of verified vehicles from trusted dealers.
              Compare prices, schedule test drives, and drive away with confidence.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/cars"
                className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-semibold transition"
              >
                Explore Cars
              </Link>

              <Link
                to="/contact"
                className="border border-gray-600 hover:border-white px-8 py-3 rounded-lg font-semibold transition"
              >
                Contact Us
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <h2 className="text-3xl font-bold text-red-500">500+</h2>
                <p className="text-gray-400">Cars Available</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-red-500">1000+</h2>
                <p className="text-gray-400">Happy Customers</p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-red-500">10+</h2>
                <p className="text-gray-400">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <img
              src={heroCar}
              alt="Luxury Car"
              className="w-full object-contain"
            />

            {/* Floating Card */}
            <div className="absolute bottom-6 left-6 bg-white text-black p-5 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg">
                BMW M4 Competition
              </h3>

              <p className="text-gray-600">
                Starting from
              </p>

              <h2 className="text-red-600 font-bold text-2xl">
                $78,500
              </h2>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;