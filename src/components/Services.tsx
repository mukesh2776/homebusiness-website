import { ArrowRight, Tractor, Shield, Sun, Home, Building2, Factory, Search, FileSignature, HardHat, Hammer } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Tractor Pile Foundation",
      description: "Efficient and rapid piling using advanced tractor-mounted rigs suitable for various terrains and tight spaces.",
      icon: <Tractor className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Manual Auger Pile",
      description: "Precision manual auger services for specialized projects, residential areas, and limited access sites.",
      icon: <HardHat className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Auger Pile Foundation",
      description: "Heavy-duty auger piling for deep foundations in commercial and industrial construction projects.",
      icon: <Hammer className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Solar Pile Foundation",
      description: "Specialized foundation solutions for solar farms and panel installations across Tamil Nadu.",
      icon: <Sun className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Residential Foundation",
      description: "Safe and durable pile foundations for apartments, villas, and independent houses.",
      icon: <Home className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Commercial Foundation",
      description: "High-load bearing foundations for malls, office buildings, and commercial complexes.",
      icon: <Building2 className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Industrial Foundation",
      description: "Heavy-duty piling solutions designed for factories, warehouses, and industrial plants.",
      icon: <Factory className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Site Inspection",
      description: "Thorough soil testing and site inspection to determine the optimal foundation strategy.",
      icon: <Search className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Foundation Consultation",
      description: "Expert consultation and planning services for all types of pile foundation projects.",
      icon: <FileSignature className="w-8 h-8 text-white" />,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-primary font-semibold text-sm mb-4">
            Our Services
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Comprehensive <span className="text-secondary">Pile Foundation</span> Solutions
          </h2>
          <p className="text-lg text-gray-600">
            We offer a wide range of professional foundation services tailored to meet the specific requirements of your construction project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 bg-primary p-2.5 rounded-lg shadow-lg">
                  {service.icon}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
                <a href="#contact" className="inline-flex items-center text-secondary font-bold hover:text-primary transition-colors mt-auto">
                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
