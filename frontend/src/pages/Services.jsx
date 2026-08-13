import { Link } from 'react-router-dom';
import { services } from '../data/content';
import { Check } from 'lucide-react';

const Services = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-primary-950 text-white py-20 mb-16">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Services</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Comprehensive interior design solutions tailored to your lifestyle, taste, and requirements.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                <div className="rounded-2xl overflow-hidden h-80 lg:h-[450px] shadow-lg">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                <h2 className="text-3xl font-serif font-bold mb-4">{service.title}</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">{service.description}</p>
                
                <h4 className="font-bold text-primary-950 uppercase tracking-wider mb-4">What's Included</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.includes.map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <Check size={18} className="text-accent mr-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <Link to="/contact" className="inline-block bg-primary-950 text-white px-8 py-3 rounded font-medium hover:bg-accent transition-colors">
                  Consult Us For {service.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
