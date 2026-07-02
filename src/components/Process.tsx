import { Search, FlaskConical, PenTool, Tractor, ShieldCheck, Flag } from "lucide-react";

export default function Process() {
  const steps = [
    { title: "Site Inspection", description: "Initial assessment of the location and project requirements.", icon: <Search className="w-6 h-6 text-white" /> },
    { title: "Soil Analysis", description: "Testing soil load-bearing capacity to determine pile depth.", icon: <FlaskConical className="w-6 h-6 text-white" /> },
    { title: "Planning", description: "Engineering the optimal piling strategy and machinery selection.", icon: <PenTool className="w-6 h-6 text-white" /> },
    { title: "Pile Installation", description: "Executing the pile foundation with precision and safety.", icon: <Tractor className="w-6 h-6 text-white" /> },
    { title: "Quality Inspection", description: "Rigorous testing of installed piles for structural integrity.", icon: <ShieldCheck className="w-6 h-6 text-white" /> },
    { title: "Project Completion", description: "Handover of the site ready for the superstructure build.", icon: <Flag className="w-6 h-6 text-white" /> },
  ];

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-primary font-semibold text-sm mb-4">
            How We Work
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Our Proven <span className="text-primary">Process</span>
          </h2>
          <p className="text-lg text-gray-600">
            A systematic and transparent approach to ensure every foundation we build meets the highest standards of safety and durability.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary transform -translate-y-1/2 rounded-full opacity-20"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full bg-white shadow-lg border-4 border-gray-50 flex items-center justify-center relative z-10 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-sm">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
                
                {/* Mobile Connector */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden w-0.5 h-8 bg-gray-200 my-4"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
