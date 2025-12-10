import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#020617] border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <span className="text-2xl font-bold tracking-tighter text-white">
              MIN <span className="text-brand-gold">RING</span>
            </span>
            <p className="mt-4 text-gray-500 text-sm">
              Tiên phong công nghệ nhẫn thông minh NFC tại Việt Nam. Kết hợp hoàn hảo giữa thời trang và công nghệ.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Liên Hệ</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-brand-gold" />
                <span>+84 347.726.501</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-brand-gold" />
                <span>ae12cnamcao@gmail.com</span>
              </li>
              
            </ul>
          </div>

          {/* Socials */}
          <div>
             <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Kết Nối</h3>
             <div className="flex space-x-4">
               <a href="https://www.facebook.com/TrongMin2k2" className="bg-white/5 p-3 rounded-full hover:bg-brand-gold hover:text-black transition-all text-gray-400">
                 <Facebook size={20} />
               </a>
               <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-brand-gold hover:text-black transition-all text-gray-400">
                 <Instagram size={20} />
               </a>
               <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-brand-gold hover:text-black transition-all text-gray-400">
                 <Twitter size={20} />
               </a>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-600 text-xs">
          <p>&copy; {new Date().getFullYear()} Min Ring. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;