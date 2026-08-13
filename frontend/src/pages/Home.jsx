import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { businessConfig } from '../config/business';
import { projects, services, testimonials, faqs } from '../data/content';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import CountUp from '../components/CountUp';
import { useState, useEffect } from 'react';

const heroImages = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000",
  "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=2000"
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="w-full">
      {/* SECTION 1 - HERO */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0 bg-black">
          {heroImages.map((img, index) => (
            <motion.img 
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: currentSlide === index ? 0.6 : 0 }}
              transition={{ duration: 1.5 }}
              src={img} 
              alt="Premium Interior" 
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ))}
        </div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-12 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 max-w-4xl mx-auto text-balance leading-tight text-white"
          >
            {businessConfig.tagline}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-gray-200"
          >
            {businessConfig.description}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link to="/contact" className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded font-medium tracking-wide hover:bg-accent-dark transition-colors text-center">
              Get a Free Consultation
            </Link>
            <Link to="/projects" className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded font-medium tracking-wide hover:bg-white hover:text-primary-950 transition-colors text-center">
              Explore Our Projects
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - TRUST / STATS */}
      <section className="py-20 bg-primary-950 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {businessConfig.stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">
                  <CountUp 
                    end={parseInt(stat.value)} 
                    label={stat.value.replace(/[0-9]/g, '')} 
                  />
                </div>
                <div className="text-sm md:text-base text-gray-400 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - FEATURED PROJECTS */}
      <section className="py-24 bg-primary-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Spaces We've Transformed</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A glimpse into some of our recent work.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 6).map((project, index) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <Link to={`/projects/${project.id}`}>
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-medium px-3 py-1 rounded-full">
                      {project.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>{project.location}</span>
                      <span>{project.style}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/projects" className="inline-flex items-center text-primary-950 font-medium hover:text-accent transition-colors uppercase tracking-wider text-sm border-b-2 border-transparent hover:border-accent pb-1">
              View All Projects <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 - BEFORE / AFTER TRANSFORMATION */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">The Power of Design</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Slide to see how we transform ordinary spaces into extraordinary homes.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl font-serif font-bold mb-4">Living Room Transformation</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                The existing space had limited storage and poor lighting. We redesigned the layout, introduced custom storage units, and utilized a warm neutral palette to create a brighter, highly functional, and more inviting space.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start text-gray-700">
                  <CheckCircle2 className="text-accent mr-3 shrink-0" size={20} />
                  <span>Maximized natural light flow</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle2 className="text-accent mr-3 shrink-0" size={20} />
                  <span>Custom wall-to-wall storage solutions</span>
                </li>
                <li className="flex items-start text-gray-700">
                  <CheckCircle2 className="text-accent mr-3 shrink-0" size={20} />
                  <span>Premium flooring upgrade</span>
                </li>
              </ul>
              <Link to="/contact" className="inline-block bg-primary-950 text-white px-8 py-3 rounded hover:bg-accent transition-colors">
                Transform Your Space
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <BeforeAfterSlider 
                beforeImage="/before.png"
                afterImage="/after.png"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 - SERVICES */}
      <section className="py-24 bg-primary-950 text-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Comprehensive interior solutions tailored to your lifestyle.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="overflow-hidden rounded-xl mb-6 h-48 relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950 to-transparent opacity-60"></div>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-gray-400 mb-4 line-clamp-2">{service.description}</p>
                <Link to="/services" className="text-sm uppercase tracking-wider font-medium text-white group-hover:text-accent flex items-center transition-colors">
                  Learn More <ArrowRight size={16} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 & 8 - WHY CHOOSE US & PROCESS */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-10">Why Choose {businessConfig.name}?</h2>
              <div className="space-y-8">
                <div>
                  <h4 className="text-xl font-bold mb-2 flex items-center">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-3">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                    </div>
                    Design That Fits Your Lifestyle
                  </h4>
                  <p className="text-gray-600 pl-11">Every space is meticulously planned around the way you live, ensuring perfect harmony between aesthetics and functionality.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 flex items-center">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-3">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                    </div>
                    End-to-End Execution
                  </h4>
                  <p className="text-gray-600 pl-11">From conceptualization to final handover, we manage the entire process so you don't have to deal with multiple contractors.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 flex items-center">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-3">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                    </div>
                    Thoughtful Material Selection
                  </h4>
                  <p className="text-gray-600 pl-11">Materials are carefully selected for durability, maintenance ease, and aesthetic appeal to ensure your home lasts a lifetime.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 flex items-center">
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center mr-3">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                    </div>
                    Transparent Process
                  </h4>
                  <p className="text-gray-600 pl-11">Clear communication, regular updates, and no hidden costs from design sign-off to handover.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-primary-50 p-10 rounded-2xl">
              <h2 className="text-3xl font-serif font-bold mb-10">Our Process</h2>
              <div className="relative border-l-2 border-gray-200 ml-4 space-y-10">
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 bg-white border-2 border-accent w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-accent">01</div>
                  <h4 className="text-lg font-bold mb-1">Consultation</h4>
                  <p className="text-gray-600 text-sm">We meet to understand your requirements, taste, and budget.</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 bg-white border-2 border-gray-300 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">02</div>
                  <h4 className="text-lg font-bold mb-1">Design & Planning</h4>
                  <p className="text-gray-600 text-sm">Detailed 2D layouts, material selection, and 3D visualizations.</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 bg-white border-2 border-gray-300 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">03</div>
                  <h4 className="text-lg font-bold mb-1">Execution</h4>
                  <p className="text-gray-600 text-sm">Our expert team begins manufacturing and on-site work.</p>
                </div>
                <div className="relative pl-8">
                  <div className="absolute -left-[17px] top-1 bg-white border-2 border-gray-300 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">04</div>
                  <h4 className="text-lg font-bold mb-1">Handover</h4>
                  <p className="text-gray-600 text-sm">Final quality check, cleaning, and handing over your dream space.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 - TESTIMONIALS */}
      <section className="py-24 bg-primary-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Client Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">What our clients say about their experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-8 rounded-2xl shadow-sm relative">
                <div className="text-accent text-6xl font-serif absolute top-4 left-6 opacity-20">"</div>
                <p className="text-gray-700 italic mb-6 relative z-10 pt-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-primary-950">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 - FAQ */}
      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-6">
            {faqs.slice(0, 4).map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h4 className="text-lg font-bold mb-3">{faq.question}</h4>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 - FINAL CTA */}
      <section className="py-24 bg-primary-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-white"></div>
          <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full border border-white"></div>
        </div>
        <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Ready to Transform Your Space?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">Tell us about your space and let's discuss how we can bring your vision to life.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/contact" className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded font-medium tracking-wide hover:bg-accent-dark transition-colors text-center">
              Get a Free Consultation
            </Link>
            <a 
              href={`https://wa.me/${businessConfig.contact.whatsapp}?text=${encodeURIComponent(businessConfig.whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-transparent border border-white text-white px-8 py-4 rounded font-medium tracking-wide hover:bg-white hover:text-primary-950 transition-colors text-center"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
