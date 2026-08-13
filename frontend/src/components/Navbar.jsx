import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { businessConfig } from '../config/business';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif font-bold text-primary-950 tracking-tight">
          {businessConfig.name}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-medium uppercase tracking-wider transition-colors ${location.pathname === link.path ? 'text-accent' : 'text-primary-700 hover:text-accent'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="bg-primary-950 text-white px-6 py-2 rounded text-sm uppercase tracking-wider hover:bg-accent transition-colors">
            Get a Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary-950" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`block text-lg font-medium py-2 border-b border-gray-100 ${location.pathname === link.path ? 'text-accent' : 'text-primary-800'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="block text-center bg-primary-950 text-white px-6 py-3 rounded text-sm uppercase tracking-wider mt-4">
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
