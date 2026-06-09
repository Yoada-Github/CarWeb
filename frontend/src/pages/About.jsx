import { FaCar,  FaUsers, FaTrophy, FaMapMarkerAlt,} from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero Section */}
      <div className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            About AutoHub
          </h1>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            We are a trusted car dealership platform connecting buyers
            with high-quality vehicles, ensuring transparency, reliability,
            and a smooth buying experience.
          </p>

        </div>
      </div>

      {/* Who We Are */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">

        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
          alt="About Cars"
          className="rounded-2xl shadow-lg"
        />

        <div>

          <h2 className="text-3xl font-bold mb-4">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-7 mb-4">
            AutoHub is a modern car marketplace designed to simplify
            the process of buying and selling vehicles. We provide
            verified listings, trusted dealers, and transparent pricing.
          </p>

          <p className="text-gray-600 leading-7">
            Our mission is to make car buying stress-free, fast, and secure
            for everyone — from first-time buyers to car enthusiasts.
          </p>

        </div>

      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 text-center">

          <div className="p-6 shadow rounded-2xl">
            <FaCar className="text-4xl text-red-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold">500+</h3>
            <p className="text-gray-500">Cars Listed</p>
          </div>

          <div className="p-6 shadow rounded-2xl">
            <FaUsers className="text-4xl text-red-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold">1200+</h3>
            <p className="text-gray-500">Happy Customers</p>
          </div>

          <div className="p-6 shadow rounded-2xl">
            <FaTrophy className="text-4xl text-red-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold">10+</h3>
            <p className="text-gray-500">Years Experience</p>
          </div>

          <div className="p-6 shadow rounded-2xl">
            <FaMapMarkerAlt className="text-4xl text-red-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold">50+</h3>
            <p className="text-gray-500">Cities Covered</p>
          </div>

        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">

        <div>

          <h2 className="text-3xl font-bold mb-4">
            Our Mission
          </h2>

          <p className="text-gray-600 leading-7 mb-4">
            Our mission is to transform the car buying experience
            by offering a transparent, secure, and efficient platform
            where users can confidently choose their next vehicle.
          </p>

          <ul className="space-y-3 text-gray-600">
            <li>✔ Verified car listings</li>
            <li>✔ Transparent pricing</li>
            <li>✔ Trusted dealers</li>
            <li>✔ Fast booking system</li>
          </ul>

        </div>

        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
          alt="Mission"
          className="rounded-2xl shadow-lg"
        />

      </div>

    </div>
  );
};

export default About;