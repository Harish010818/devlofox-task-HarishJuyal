import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground font-inter">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-playfair font-bold mb-4">
              Safi Seaside Tours
            </h3>
            <p className="text-sm opacity-90 mb-4">
              Guiding Unforgettable Journeys through Nova Scotia
            </p>
            <div className="space-y-2">
              <a
                href="tel:+19024027263"
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
              >
                <Phone className="h-4 w-4" />
                +1 (902) 402-7263
              </a>
              <a
                href="mailto:info@safiseasidetours.ca"
                className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
              >
                <Mail className="h-4 w-4" />
                info@safiseasidetours.ca
              </a>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                Halifax, Nova Scotia
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              <Link to="/" className="block text-sm hover:opacity-80 transition-opacity">
                Home
              </Link>
              <Link to="/about" className="block text-sm hover:opacity-80 transition-opacity">
                About Us
              </Link>
              <Link to="/tours" className="block text-sm hover:opacity-80 transition-opacity">
                Tours & Experiences
              </Link>
              <Link to="/airport" className="block text-sm hover:opacity-80 transition-opacity">
                Airport Transfers
              </Link>
              <Link to="/gallery" className="block text-sm hover:opacity-80 transition-opacity">
                Gallery
              </Link>
              <Link to="/faq" className="block text-sm hover:opacity-80 transition-opacity">
                FAQ
              </Link>
              <Link to="/contact" className="block text-sm hover:opacity-80 transition-opacity">
                Contact
              </Link>
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <p className="text-sm opacity-90 mb-4">
              Stay connected for the latest tours and Nova Scotia adventures
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 Safi Seaside Tours. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
