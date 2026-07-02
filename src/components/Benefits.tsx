import { CheckCircle } from "lucide-react";

export default function Benefits() {
  const benefits = [
    "Suitable for weak and compressible soil",
    "Provides higher structural stability",
    "Long-lasting and durable foundation",
    "Fast and efficient construction process",
    "Cost-effective for large-scale projects",
    "Ideal for industrial and commercial projects",
    "Supports heavy structures and dynamic loads",
    "Minimizes soil excavation and disposal",
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
              Why Choose <span className="text-secondary">Pile Foundation?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              When shallow foundations cannot support heavy loads or when soil conditions are poor, pile foundations provide the necessary strength and stability for your structure by transferring loads to deeper, stronger soil layers.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-primary w-6 h-6 shrink-0 mt-0.5" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary transform rotate-3 rounded-2xl opacity-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Pile Foundation Benefits" 
              className="relative rounded-2xl shadow-xl w-full object-cover h-[450px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
