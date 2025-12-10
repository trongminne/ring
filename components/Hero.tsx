import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Droplets, BatteryCharging, Play, X } from 'lucide-react';

const Hero: React.FC = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // 👉 Thêm sự kiện ESC để đóng video
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#020617] via-[#0f172a] to-[#020617]">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left mb-12 md:mb-0 pt-20 md:pt-0">
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-fade-in">
            Công Nghệ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">
              Trong Tầm Tay
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-400 max-w-lg mx-auto md:mx-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Min Ring - Chiếc nhẫn NFC thông minh kết nối thế giới số của bạn. 
            Chia sẻ danh thiếp, mở khóa cửa, và tự động hóa điện thoại chỉ với một chạm.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <button className="bg-brand-gold hover:bg-yellow-500 text-black px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              Khám Phá Ngay <ArrowRight size={20} />
            </button>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="group border border-white/20 hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium transition-all backdrop-blur-sm flex items-center gap-3"
            >
              <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play size={12} fill="currentColor" />
              </div>
              Xem Video
            </button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 border-t border-gray-800 pt-8 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-brand-gold mb-1">
                <BatteryCharging className="w-5 h-5" />
                <span className="font-bold">Không Pin</span>
              </div>
              <p className="text-xs text-gray-500">Hoạt động vĩnh viễn</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-blue-400 mb-1">
                <Droplets className="w-5 h-5" />
                <span className="font-bold">Chống Nước</span>
              </div>
              <p className="text-xs text-gray-500">Chuẩn IP68</p>
            </div>
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-purple-400 mb-1">
                <Zap className="w-5 h-5" />
                <span className="font-bold">NFC Tốc Độ</span>
              </div>
              <p className="text-xs text-gray-500">Chip 213/215/216</p>
            </div>
          </div>
        </div>

        {/* Hero Image / Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
           {/* Decorative circles */}
           <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-white/5 rounded-full animate-[spin_10s_linear_infinite]"></div>
           <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] border border-dashed border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
           
           {/* Ring Image */}
           <div className="relative z-10 transform hover:scale-110 transition-transform duration-500 cursor-pointer">
              <img 
                src="Assets/Ring_detail/Sliver_ring.png" 
                alt="Min Ring Hero" 
                className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full shadow-[0_0_50px_rgba(212,175,55,0.3)] border-4 border-brand-gold/20 hover:rotate-6 transition-all duration-500"
              />
              <div className="absolute -bottom-4 -right-4 bg-glass glass-panel p-4 rounded-xl border border-white/10">
                <p className="text-brand-gold font-bold">Phiên bản Gold</p>
                <p className="text-xs text-gray-400">Limited Edition</p>
              </div>
           </div>
        </div>

      </div>

      {/* Video Modal Overlay */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity animate-fade-in"
            onClick={() => setIsVideoOpen(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.2)] border border-white/10 animate-slide-up z-10 group">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 bg-black/50 hover:bg-brand-gold hover:text-black rounded-full text-white transition-all backdrop-blur-sm"
            >
              <X size={24} />
            </button>
            
            {/* Video */}
            <iframe 
              width="100%" 
              height="100%" 
              src="Assets/Ring_detail/pr__ring.mp4" 
              title="Min Ring Technology" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="w-full h-full object-cover"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
