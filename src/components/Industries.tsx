export default function Industries() {
  const industries = [
    { name: "Residential Buildings", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Commercial Buildings", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Factories", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Warehouses", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Apartment Projects", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Solar Projects", image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Farm Buildings", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Industrial Projects", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Schools", image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { name: "Hospitals", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-secondary font-semibold text-sm mb-4">
            Sectors We Serve
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Industries We <span className="text-primary">Serve</span>
          </h2>
          <p className="text-lg text-gray-600">
            From residential homes to massive industrial complexes, our pile foundation services are trusted across diverse sectors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <div key={index} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 aspect-[4/5]">
              <img 
                src={industry.image} 
                alt={industry.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 w-full p-4 transform transition-transform duration-300 group-hover:-translate-y-2">
                <h3 className="text-white font-bold text-center leading-tight">{industry.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
