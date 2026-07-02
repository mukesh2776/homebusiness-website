import { MapPin, Calendar, CheckCircle, Hammer } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      name: "Sunrise Apartments",
      location: "Coimbatore",
      type: "Tractor Pile Foundation",
      date: "March 2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Tech Park Phase II",
      location: "Chennai",
      type: "Auger Pile Foundation",
      date: "August 2023",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Mega Solar Plant",
      location: "Madurai",
      type: "Solar Pile Foundation",
      date: "November 2023",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Industrial Warehouse",
      location: "Tiruppur",
      type: "Manual Auger Pile",
      date: "January 2024",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "City Mall",
      location: "Salem",
      type: "Tractor Pile Foundation",
      date: "April 2024",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "River View Villas",
      location: "Erode",
      type: "Residential Foundation",
      date: "June 2024",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-secondary font-semibold text-sm mb-4">
              Our Portfolio
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Recently <span className="text-primary">Completed Projects</span>
            </h2>
            <p className="text-lg text-gray-600">
              A glimpse into our successful foundation projects delivered with precision across Tamil Nadu.
            </p>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center justify-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            View All Projects
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                  <CheckCircle size={14} /> Completed
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{project.name}</h3>
                
                <div className="space-y-3">
                  <div className="flex items-start text-sm">
                    <MapPin className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                    <span className="text-gray-600 font-medium">{project.location}</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <Hammer className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                    <span className="text-gray-600 font-medium">{project.type}</span>
                  </div>
                  <div className="flex items-start text-sm">
                    <Calendar className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                    <span className="text-gray-600 font-medium">{project.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden">
          <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors w-full">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
