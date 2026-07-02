import { CheckCircle2 } from "lucide-react";

export default function About() {
  const values = [
    "Quality",
    "Safety",
    "Customer Satisfaction",
    "On-Time Completion"
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-secondary font-semibold text-sm mb-6">
              About Our Company
            </div>
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              About <span className="text-primary">SRIMUTHU PILE FOUNDATION</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              SRIMUTHU PILE FOUNDATION is a trusted pile foundation contractor serving residential, commercial, industrial, and solar projects across Tamil Nadu. We specialize in delivering durable, safe, and cost-effective foundation solutions using modern piling equipment and experienced professionals.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission & Values</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our mission is to build the strongest foundations for the future of Tamil Nadu's infrastructure while maintaining the highest safety and quality standards.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-6 h-6 shrink-0" />
                  <span className="font-semibold text-gray-800">{value}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center gap-8">
              <div>
                <span className="block text-4xl font-extrabold text-primary mb-1">10+</span>
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Years Exp</span>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <span className="block text-4xl font-extrabold text-primary mb-1">500+</span>
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Projects</span>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="order-1 lg:order-2 relative">
            <div className="grid grid-cols-2 gap-6">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Construction Engineer" 
                className="w-full h-72 object-cover rounded-2xl shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Pile Foundation Work" 
                className="w-full h-72 object-cover rounded-2xl shadow-lg mt-12"
              />
            </div>
            {/* Floating Experience Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-full shadow-2xl border-4 border-white flex flex-col items-center justify-center w-36 h-36">
              <span className="text-secondary font-extrabold text-4xl">100%</span>
              <span className="text-xs font-bold text-gray-600 text-center mt-1 uppercase tracking-wide">Quality<br/>Assured</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
