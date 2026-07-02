import { ShieldCheck, Settings, Banknote, Package, Clock, ShieldAlert, Wrench, Map } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    { title: "Experienced Engineers", description: "Our team consists of highly qualified engineers with decades of combined experience.", icon: <ShieldCheck className="w-8 h-8 text-secondary" /> },
    { title: "Modern Machinery", description: "We utilize state-of-the-art drilling and piling equipment for maximum efficiency.", icon: <Settings className="w-8 h-8 text-secondary" /> },
    { title: "Affordable Pricing", description: "Transparent and competitive pricing without compromising on quality or safety.", icon: <Banknote className="w-8 h-8 text-secondary" /> },
    { title: "High-Quality Materials", description: "We source only the best industry-standard materials for long-lasting foundations.", icon: <Package className="w-8 h-8 text-secondary" /> },
    { title: "Timely Completion", description: "Strict adherence to project timelines to ensure your construction stays on schedule.", icon: <Clock className="w-8 h-8 text-secondary" /> },
    { title: "Safety Standards", description: "Uncompromising approach to site safety and structural integrity.", icon: <ShieldAlert className="w-8 h-8 text-secondary" /> },
    { title: "Customized Solutions", description: "Tailored foundation strategies based on specific soil conditions and structural loads.", icon: <Wrench className="w-8 h-8 text-secondary" /> },
    { title: "Tamil Nadu Wide", description: "Providing robust foundation services across all districts of Tamil Nadu.", icon: <Map className="w-8 h-8 text-secondary" /> },
  ];

  return (
    <section className="py-20 md:py-28 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-white font-semibold text-sm mb-4">
            Why Choose Us
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            The <span className="text-secondary">Right Choice</span> for Your Foundation Needs
          </h2>
          <p className="text-lg text-blue-100">
            We bring expertise, technology, and dedication to every project, ensuring your structure stands strong for generations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1">
              <div className="bg-white p-3 rounded-lg inline-block mb-4 shadow-sm">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{reason.title}</h3>
              <p className="text-blue-100 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
