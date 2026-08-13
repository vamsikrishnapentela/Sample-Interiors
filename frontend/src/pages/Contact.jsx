import { useState } from 'react';
import axios from 'axios';
import { businessConfig } from '../config/business';
import { Phone, Mail, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    propertyType: '1BHK',
    projectType: '',
    estimatedBudget: 'Under ₹5 Lakhs',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      // Point this to your backend deployed URL in production
      const apiUrl = 'http://localhost:5000/api/enquiries';
      
      const response = await axios.post(apiUrl, formData);
      
      if (response.data.success) {
        setStatus({ type: 'success', message: 'Thank you! Your enquiry has been submitted successfully. We will get back to you soon.' });
        setFormData({
          name: '', phone: '', email: '', city: '',
          propertyType: '1BHK', projectType: '', estimatedBudget: 'Under ₹5 Lakhs', message: ''
        });
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus({ 
        type: 'error', 
        message: error.response?.data?.message || 'Something went wrong. Please try again or contact us via WhatsApp.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-20">
      <div className="bg-primary-950 text-white py-16 mb-16">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Ready to start your design journey? Get in touch with our team for a free consultation.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-12">
            <div>
              <h2 className="text-2xl font-serif font-bold mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">We would love to hear about your space and discuss how we can help you create the home of your dreams.</p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mr-4 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                    <p className="text-gray-600">{businessConfig.contact.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mr-4 shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-gray-600">{businessConfig.contact.email}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mr-4 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Office</h4>
                    <p className="text-gray-600">{businessConfig.contact.address}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <h3 className="font-bold text-xl mb-4">Quick Chat</h3>
              <p className="text-gray-600 mb-6 text-sm">Have a quick question? Message us directly on WhatsApp.</p>
              <a 
                href={`https://wa.me/${businessConfig.contact.whatsapp}?text=${encodeURIComponent(businessConfig.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-full bg-[#25D366] text-white py-3 rounded font-medium hover:bg-[#20bd5a] transition-colors"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-100">
            <h2 className="text-3xl font-serif font-bold mb-8">Request a Free Consultation</h2>
            
            {status.message && (
              <div className={`p-4 rounded-lg mb-8 flex items-start ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                {status.type === 'success' ? <CheckCircle className="mr-3 shrink-0" /> : <AlertCircle className="mr-3 shrink-0" />}
                <p>{status.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors" placeholder="Your full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors" placeholder="10-digit mobile number" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                  <select name="city" required value={formData.city} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors">
                    <option value="" disabled>Select your city</option>
                    {businessConfig.locations.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                  <select name="propertyType" value={formData.propertyType} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors">
                    <option value="1BHK">1 BHK</option>
                    <option value="2BHK">2 BHK</option>
                    <option value="3BHK">3 BHK</option>
                    <option value="Villa">Villa / Independent House</option>
                    <option value="Office">Commercial / Office</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Budget</label>
                  <select name="estimatedBudget" value={formData.estimatedBudget} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors">
                    <option value="Under ₹5 Lakhs">Under ₹5 Lakhs</option>
                    <option value="₹5–10 Lakhs">₹5–10 Lakhs</option>
                    <option value="₹10–20 Lakhs">₹10–20 Lakhs</option>
                    <option value="₹20 Lakhs+">₹20 Lakhs+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                <textarea name="message" rows="4" value={formData.message} onChange={handleChange} className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-gray-50 focus:bg-white transition-colors resize-none" placeholder="Tell us briefly about your requirements..."></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary-950 text-white py-4 rounded font-bold uppercase tracking-wider hover:bg-accent transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSubmitting ? (
                  <><Loader2 className="animate-spin mr-2" /> Submitting...</>
                ) : 'Submit Enquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
