import { useState } from 'react';
import { Link } from 'react-router-dom';
import InstaIcon from '../assets/insta.png';
import LinkedinIcon from '../assets/Linkedin.png';
import DigiLogo from '../assets/Digilogo.jpg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-surface text-text-primary p-4 shadow-soft-warm sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo + Text */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={DigiLogo}
            alt="Digi-Aata Logo"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-2xl font-heading font-bold">Digi-Aata</span>
        </Link>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            )}
          </button>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-muted">Home</Link>
          <Link to="/about" className="hover:text-muted">About</Link>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/digi_aata"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-7 h-7 rounded-md overflow-hidden"
          >
            <img src={InstaIcon} alt="Instagram" className="w-full h-full object-cover" />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/showcase/digiaata/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-7 h-7 rounded-md overflow-hidden"
          >
            <img src={LinkedinIcon} alt="LinkedIn" className="w-full h-full object-cover" />
          </a>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 text-center space-y-2">
          <Link to="/" className="block py-2 hover:bg-bg-base" onClick={toggleMenu}>Home</Link>
          <Link to="/about" className="block py-2 hover:bg-bg-base" onClick={toggleMenu}>About</Link>

          {/* Icons for mobile */}
          <div className="flex justify-center gap-6 py-4">
            <a
              href="https://www.instagram.com/digi_aata"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-md overflow-hidden"
            >
              <img src={InstaIcon} alt="Instagram" className="w-full h-full object-cover" />
            </a>

            <a
              href="https://www.linkedin.com/showcase/digiaata/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-8 h-8 rounded-md overflow-hidden"
            >
              <img src={LinkedinIcon} alt="LinkedIn" className="w-full h-full object-cover" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
