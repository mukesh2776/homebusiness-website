import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Project Manager, Prime Builders",
      content: "Professional team with excellent workmanship. They completed the pile foundation for our apartment project in Coimbatore well ahead of schedule without any compromises on quality.",
      rating: 5
    },
    {
      name: "Karthikeyan S.",
      role: "Factory Owner",
      content: "Completed our industrial warehouse project on time with quality work. The tractor pile machinery they used was very efficient for our specific soil conditions.",
      rating: 5
    },
    {
      name: "Senthil Nathan",
      role: "Residential Client",
      content: "Highly recommended for pile foundation work. Very transparent pricing, experienced engineers, and they explain the entire process clearly. Extremely satisfied with their service.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-secondary font-semibold text-sm mb-4">
            Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-lg text-gray-600">
            Don't just take our word for it. Here's what our satisfied clients have to say about our foundation services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-200" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-8 italic relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
