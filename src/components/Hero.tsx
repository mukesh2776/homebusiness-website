import { ArrowRight, CheckCircle, ShieldCheck, MapPin, Users } from "lucide-react";

export default function Hero() {
  const trustBadges = [
    { icon: <CheckCircle className="text-secondary w-5 h-5 shrink-0" />, text: "10+ Years Experience" },
    { icon: <MapPin className="text-secondary w-5 h-5 shrink-0" />, text: "Tamil Nadu Service" },
    { icon: <ShieldCheck className="text-secondary w-5 h-5 shrink-0" />, text: "Professional Equipment" },
    { icon: <Users className="text-secondary w-5 h-5 shrink-0" />, text: "Experienced Team" },
  ];

  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-40 md:pb-32 overflow-hidden min-h-[90vh] flex items-center bg-gray-50">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541888086925-0c670a442e97?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Pile Foundation Construction Site" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
        {/* Fallback gradient for smaller screens */}
        <div className="absolute inset-0 bg-white/80 md:hidden"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-2 bg-blue-50 border border-blue-100 rounded-full text-primary font-semibold text-sm mb-6 shadow-sm">
            #1 Pile Foundation Contractor in Tamil Nadu
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
            Strong Foundations for <br className="hidden md:block" />
            <span className="text-primary">Stronger Structures</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed max-w-2xl font-medium">
            SRIMUTHU PILE FOUNDATION provides reliable and professional pile foundation services across Tamil Nadu using modern equipment and experienced professionals.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <a 
              href="#contact" 
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-md font-bold text-lg transition-transform hover:-translate-y-1 shadow-lg shadow-blue-500/30 flex items-center gap-2"
            >
              Get Free Quote
              <ArrowRight size={20} />
            </a>
            <a 
              href="tel:+919876543210" 
              className="bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-md font-bold text-lg transition-transform hover:-translate-y-1 shadow-md flex items-center gap-2"
            >
              Call Now
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-gray-100 shadow-sm transition-transform hover:-translate-y-1">
                {badge.icon}
                <span className="text-sm font-bold text-gray-800 leading-tight">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
