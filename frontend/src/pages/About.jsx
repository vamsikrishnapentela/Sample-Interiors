import { businessConfig } from '../config/business';
import { Target, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-primary-950 text-white py-24 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
            alt="About Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">About {businessConfig.name}</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Creating thoughtful spaces for modern living.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto space-y-20">
          
          {/* Brand Story */}
          <div className="text-center">
            <h2 className="text-3xl font-serif font-bold mb-6">Our Story</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Founded on the principle that good design should be accessible, functional, and deeply personal, {businessConfig.name} has grown from a small passionate team into one of the region's most trusted interior design studios.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We believe that your home should be a reflection of who you are, how you live, and what you love. Over the past {businessConfig.stats.find(s => s.label.includes('Experience'))?.value || '8+ years'}, we've transformed hundreds of spaces, always keeping our clients' vision at the center of everything we do.
            </p>
          </div>

          {/* Philosophy / Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-8 border-t border-gray-200">
            <div>
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Function First</h3>
              <p className="text-gray-600">A space must work perfectly before it can look perfect. We prioritize usability in every design.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Client Centric</h3>
              <p className="text-gray-600">Your vision drives our process. We listen, adapt, and design spaces tailored exactly to you.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Uncompromising Quality</h3>
              <p className="text-gray-600">From materials to execution, we maintain strict quality standards to ensure longevity.</p>
            </div>
          </div>

          {/* Team Section (Demo) */}
          <div className="pt-8 border-t border-gray-200">
            <h2 className="text-3xl font-serif font-bold mb-10 text-center">Meet the Design Team</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {[
                { name: 'Ananya S.', role: 'Principal Designer', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
                { name: 'Rahul V.', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
                { name: 'Meera K.', role: 'Senior Interior Architect', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' }
              ].map((member, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-4 shadow-md">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <h4 className="font-bold text-lg">{member.name}</h4>
                  <p className="text-accent">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
