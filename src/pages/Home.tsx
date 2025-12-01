import { Link } from 'react-router-dom';
import HeroBg from '../assets/wooden-bg.jpg'; // <-- your new background image

const Home: React.FC = () => {
  return (
    <div className="bg-white text-text-primary">

      {/* Hero Section with new wooden toy background */}
      <section
        className="relative h-[70vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${HeroBg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white p-4">
            <h1 className="text-5xl md:text-7xl font-heading mb-4 font-bold tracking-tight">
              The Legend of Digi-Aata
            </h1>

            <p className="text-lg md:text-xl font-sans mb-8 max-w-2xl mx-auto">
              In a world brimming with digital distractions, a small group of artisans decided
              to bring back the joy of tangible play. They crafted toys that were not just
              beautiful, but also sparked imagination and creativity. Thus, Digi-Aata was born.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block bg-accent text-white px-10 py-4 rounded-lg text-lg
              hover:bg-opacity-90 transition-transform transform hover:scale-105"
            >
              Explore Our Creations
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-[#fff6eb] text-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading mb-6 font-bold">Our Story</h2>
          <p className="text-lg md:text-xl mb-4">
            Digi-Aata is more than just a toy store; it's a celebration of childhood imagination.
            Our journey began in a small workshop, with a simple mission: to create handcrafted toys
            that inspire joyful learning and endless adventures.
          </p>
          <p className="text-lg md:text-xl mb-4">
            Each toy is lovingly made from natural materials, designed to be both beautiful and durable.
            We believe in the power of play to shape young minds, and we're passionate about creating
            products that are as good for the planet as they are for your little ones.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
