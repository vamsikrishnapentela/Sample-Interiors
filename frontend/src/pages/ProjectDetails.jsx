import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/content';
import { businessConfig } from '../config/business';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { MapPin, Home, Palette, ArrowLeft } from 'lucide-react';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Project not found</h1>
        <Link to="/projects" className="text-accent hover:underline">Return to projects</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      {/* Hero Image */}
      <div className="w-full h-[50vh] md:h-[70vh] relative">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 bg-gradient-to-t from-black/80 to-transparent text-white">
          <div className="container mx-auto">
            <Link to="/projects" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={16} className="mr-2" /> Back to Projects
            </Link>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-white">{project.title}</h1>
            <div className="flex flex-wrap gap-6 text-sm md:text-base text-gray-200">
              <div className="flex items-center"><MapPin size={18} className="mr-2" /> {project.location}</div>
              <div className="flex items-center"><Home size={18} className="mr-2" /> {project.category}</div>
              <div className="flex items-center"><Palette size={18} className="mr-2" /> {project.style}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Project Overview</h2>
              <p className="text-gray-700 text-lg leading-relaxed">{project.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-primary-50 p-8 rounded-xl">
                <h3 className="text-xl font-bold mb-4">The Challenge</h3>
                <p className="text-gray-700">{project.challenge}</p>
              </div>
              <div className="bg-primary-50 p-8 rounded-xl">
                <h3 className="text-xl font-bold mb-4">Our Approach</h3>
                <p className="text-gray-700">{project.approach}</p>
              </div>
            </div>

            {project.beforeImage && project.afterImage && (
              <div>
                <h2 className="text-3xl font-serif font-bold mb-6">Before & After</h2>
                <BeforeAfterSlider 
                  beforeImage={project.beforeImage} 
                  afterImage={project.afterImage} 
                />
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="text-3xl font-serif font-bold mb-6">Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((img, idx) => (
                    <img key={idx} src={img} alt={`${project.title} Gallery ${idx + 1}`} className="w-full h-64 object-cover rounded-xl shadow-sm" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar CTA */}
          <div>
            <div className="sticky top-32 bg-primary-950 text-white p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-serif font-bold mb-4">Like what you see?</h3>
              <p className="text-gray-400 mb-8">Let's discuss how we can bring this level of design to your space.</p>
              <Link to="/contact" className="block w-full bg-accent text-white py-3 rounded font-medium hover:bg-accent-dark transition-colors mb-4">
                Start Your Project
              </Link>
              <a 
                href={`https://wa.me/${businessConfig.contact.whatsapp}?text=${encodeURIComponent("Hi, I saw the " + project.title + " project and I'm interested in something similar.")}`}
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-transparent border border-white text-white py-3 rounded font-medium hover:bg-white hover:text-primary-950 transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
