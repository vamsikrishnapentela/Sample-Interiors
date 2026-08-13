import { Link } from 'react-router-dom';
import { businessConfig } from '../config/business';
import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">{businessConfig.name}</h3>
            <p className="text-gray-400 mb-6">{businessConfig.description}</p>
            <div className="flex space-x-4">
              <a href={businessConfig.social.instagram} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href={businessConfig.social.facebook} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-300">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-300">Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Full Home Interiors</li>
              <li className="text-gray-400">Modular Kitchens</li>
              <li className="text-gray-400">Living Room Interiors</li>
              <li className="text-gray-400">Bedroom Interiors</li>
              <li className="text-gray-400">Commercial Interiors</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 uppercase tracking-wider text-gray-300">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone size={20} className="mr-3 text-accent shrink-0 mt-1" />
                <span className="text-gray-400">{businessConfig.contact.phone}</span>
              </li>
              <li className="flex items-start">
                <Mail size={20} className="mr-3 text-accent shrink-0 mt-1" />
                <span className="text-gray-400">{businessConfig.contact.email}</span>
              </li>
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-accent shrink-0 mt-1" />
                <span className="text-gray-400">{businessConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {businessConfig.name}. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
