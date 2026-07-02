"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is pile foundation?",
      answer: "A pile foundation is a deep foundation consisting of a long, slender column of concrete, steel, or wood that is driven or bored into the ground. It transfers the structural load to a deeper, stronger layer of soil or rock when the shallow soil is too weak."
    },
    {
      question: "Why choose tractor pile foundation?",
      answer: "Tractor pile foundation machines are highly mobile, cost-effective, and efficient. They can easily maneuver in tight spaces, varied terrains, and offer rapid installation, significantly reducing overall construction time for appropriate projects."
    },
    {
      question: "How much does pile foundation cost?",
      answer: "The cost depends on various factors including soil conditions, pile depth, diameter, type of machinery used, and the total number of piles required. We offer free site inspections and transparent, customized quotations based on your specific project needs."
    },
    {
      question: "How long does installation take?",
      answer: "Installation time varies by project size and complexity. For a standard residential project, it might take 3-7 days, while large commercial projects will take longer. Using modern machinery like tractor augers significantly speeds up the process."
    },
    {
      question: "Do you work across Tamil Nadu?",
      answer: "Yes, we provide our professional pile foundation services across all districts of Tamil Nadu, including Coimbatore, Chennai, Madurai, Trichy, Salem, and rural areas."
    },
    {
      question: "Do you provide free site inspection?",
      answer: "Yes, we provide free initial site inspections and consultations to assess your soil conditions and recommend the best foundation strategy before providing a final quote."
    }
  ];

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-primary font-semibold text-sm mb-4">
            <HelpCircle size={16} /> FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-gray-600">
            Find answers to common questions about our pile foundation services.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'border-primary shadow-md' : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-primary' : 'text-gray-900'}`}>
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${openIndex === index ? 'transform rotate-180 text-primary' : ''}`} 
                />
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Still have questions?</p>
          <a href="#contact" className="inline-flex font-bold text-secondary hover:text-primary transition-colors">
            Contact our experts today
          </a>
        </div>
      </div>
    </section>
  );
}
