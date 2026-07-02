import { MapPin, Navigation } from "lucide-react";

export default function ServiceAreas() {
  const cities = [
    "Coimbatore", "Tiruppur", "Erode", "Salem", 
    "Namakkal", "Karur", "Dindigul", "Madurai", 
    "Trichy", "Nilgiris", "Pollachi"
  ];

  return (
    <section className="py-20 md:py-28 bg-blue-50 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-white border border-blue-200 rounded-full text-primary font-semibold text-sm mb-4 shadow-sm">
            Where We Work
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Service <span className="text-primary">Areas</span>
          </h2>
          <p className="text-lg text-gray-600">
            We proudly serve clients across Tamil Nadu, delivering top-quality pile foundation solutions to every major city and district.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {cities.map((city, index) => (
            <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3 hover:shadow-md transition-shadow hover:border-blue-200 group">
              <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-primary transition-colors">
                <MapPin className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
              </div>
              <span className="font-semibold text-gray-800">{city}</span>
            </div>
          ))}
        </div>
        
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-center shadow-xl text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
            <Navigation size={200} />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">And Across the Entire Tamil Nadu</h3>
          <p className="text-blue-100 max-w-2xl mx-auto relative z-10 mb-8">
            No matter where your construction site is located in Tamil Nadu, our team is equipped to mobilize our machinery and expertise to your location.
          </p>
          <a href="#contact" className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-md shadow-md hover:bg-gray-50 transition-colors relative z-10">
            Contact Us for Your Area
          </a>
        </div>
      </div>
    </section>
  );
}
