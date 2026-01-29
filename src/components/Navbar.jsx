import { useState, useEffect } from 'react';
import { FaInstagram, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-bbq-darker/98 backdrop-blur-md shadow-lg'
            : 'bg-bbq-darker/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-3xl md:text-4xl font-display font-bold text-bbq-orange tracking-wider">
                KBC
              </h1>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white hover:text-bbq-orange transition-colors font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="text-white hover:text-bbq-orange transition-colors font-medium"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="text-white hover:text-bbq-orange transition-colors font-medium"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-white hover:text-bbq-orange transition-colors font-medium"
              >
                Contact
              </button>
            </div>

            {/* Social Icons & Mobile Toggle */}
            <div className="flex items-center space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-bbq-orange text-2xl transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-bbq-orange text-2xl transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white text-2xl ml-2 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-16 right-0 w-64 h-full bg-bbq-darker/98 backdrop-blur-md z-40 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col space-y-6 p-6">
          <button
            onClick={() => scrollToSection('home')}
            className="text-white hover:text-bbq-orange transition-colors text-left text-lg font-medium"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('menu')}
            className="text-white hover:text-bbq-orange transition-colors text-left text-lg font-medium"
          >
            Menu
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className="text-white hover:text-bbq-orange transition-colors text-left text-lg font-medium"
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-white hover:text-bbq-orange transition-colors text-left text-lg font-medium"
          >
            Contact
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;