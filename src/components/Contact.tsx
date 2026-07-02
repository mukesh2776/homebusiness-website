import { Phone, Mail, MapPin, Send, Clock, Building } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large CTA Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 bg-blue-50 p-8 md:p-12 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 relative z-10">
            Need a Reliable <span className="text-secondary">Pile Foundation</span> Contractor?
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto relative z-10">
            Contact our experts today for a free consultation, site inspection, and detailed quotation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <a href="tel:+919876543210" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-md font-bold text-lg transition-transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2">
              <Phone size={20} />
              Call Now
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Contact Info & Map */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Contact Information</h3>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-orange-50 p-3 rounded-lg text-secondary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Phone Number</h4>
                  <p className="text-gray-600">+91 98765 43210</p>
                  <p className="text-gray-600">+91 98765 43211</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-50 p-3 rounded-lg text-secondary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email Address</h4>
                  <p className="text-gray-600">info@srimuthupile.com</p>
                  <p className="text-gray-600">quotes@srimuthupile.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-50 p-3 rounded-lg text-secondary shrink-0">
                  <Building size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Office Address</h4>
                  <p className="text-gray-600">
                    123 Construction Avenue, Near Tech Park,<br />
                    Coimbatore, Tamil Nadu 641001, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-50 p-3 rounded-lg text-secondary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Business Hours</h4>
                  <p className="text-gray-600">Mon - Sat: 8:00 AM - 7:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed (Emergency calls only)</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-xl overflow-hidden shadow-md h-64 w-full bg-gray-200 border border-gray-100">
              <iframe 
                src="https://maps.google.com/maps?q=Srimuthu+Pile+Foundation,+Coimbatore,+Tamil+Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Srimuthu Pile Foundation Location Map"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -z-10"></div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Request a Free Quote</h3>
            <p className="text-gray-600 mb-8">Fill out the form below and we will get back to you within 24 hours.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" placeholder="John Doe" required />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" placeholder="+91 98765 43210" required />
                </div>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">Project Location *</label>
                <input type="text" id="location" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" placeholder="e.g. Coimbatore, Tamil Nadu" required />
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                <select id="type" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors bg-white">
                  <option value="">Select Project Type</option>
                  <option value="residential">Residential Building</option>
                  <option value="commercial">Commercial Complex</option>
                  <option value="industrial">Industrial / Factory</option>
                  <option value="solar">Solar Plant</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Additional Details</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors resize-none" placeholder="Tell us about your soil type, total area, or any specific requirements..."></textarea>
              </div>

              <button type="submit" className="w-full bg-secondary hover:bg-orange-700 text-white font-bold py-4 px-6 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 hover:-translate-y-1">
                <Send size={18} />
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
