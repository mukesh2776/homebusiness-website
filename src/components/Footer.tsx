import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="font-extrabold text-2xl tracking-tight flex flex-col mb-6">
              <span className="text-white leading-none">SRIMUTHU</span>
              <span className="text-secondary text-[0.65rem] tracking-[0.2em] mt-1 font-bold">PILE FOUNDATION</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Trusted pile foundation contractors across Tamil Nadu, providing strong foundations for stronger structures with modern equipment and experienced professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs" aria-label="Facebook">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs" aria-label="Instagram">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-xs" aria-label="Twitter">
                X
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="#home" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Home</Link></li>
              <li><Link href="#about" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> About Us</Link></li>
              <li><Link href="#services" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Services</Link></li>
              <li><Link href="#projects" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Projects</Link></li>
              <li><Link href="#faq" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> FAQ</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Tractor Pile Foundation</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Auger Pile Foundation</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Solar Pile Foundation</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Industrial Foundation</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors flex items-center"><span className="text-secondary mr-2">›</span> Residential Foundation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-secondary mt-1 mr-3 shrink-0" size={20} />
                <span>Coimbatore, Tamil Nadu, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-secondary mr-3 shrink-0" size={20} />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center">
                <Mail className="text-secondary mr-3 shrink-0" size={20} />
                <a href="mailto:info@srimuthupile.com" className="hover:text-white transition-colors">info@srimuthupile.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} Srimuthu Pile Foundation. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
