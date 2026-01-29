import { FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-bbq-darker border-t border-bbq-charcoal py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Brand */}
          <h3 className="text-4xl md:text-5xl font-display font-bold text-bbq-orange tracking-wider">
            KBC
          </h3>

          {/* Tagline */}
          <p className="text-gray-400 text-center text-lg">
            Where Smoke Meets Perfection
          </p>

          {/* Social Icons */}
          <div className="flex items-center space-x-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-bbq-orange text-3xl transition-colors duration-300"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-bbq-orange text-3xl transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-bbq-charcoal" />

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {currentYear} KBC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;