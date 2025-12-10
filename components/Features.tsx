import React from 'react';
import { Share2, Smartphone, ShieldCheck, Wifi } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Share2 className="w-8 h-8 text-brand-gold" />,
      title: "Danh Thiếp Số",
      description: "Chạm nhẫn vào điện thoại đối tác để chia sẻ ngay thông tin liên hệ, Facebook, Zalo, Website mà không cần cài app."
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-400" />,
      title: "Tự Động Hóa",
      description: "Cài đặt nhẫn để tự động chạy các tác vụ: Mở nhạc, Bật Wifi, Chuyển chế độ im lặng thông qua ứng dụng Shortcuts."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-400" />,
      title: "Khóa Thông Minh",
      description: "Sử dụng làm chìa khóa cho khóa cửa thông minh (Smart Lock), thang máy chung cư, thẻ chấm công văn phòng."
    },
    {
      icon: <Wifi className="w-8 h-8 text-purple-400" />,
      title: "Kết Nối Tức Thì",
      description: "Không cần Bluetooth, không cần sạc pin. Công nghệ NFC thụ động giúp nhẫn luôn sẵn sàng 24/7."
    }
  ];

  return (
    <section id="features" className="py-20 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tại Sao Chọn <span className="text-brand-gold">Min Ring</span>?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Hơn cả một món trang sức, Min Ring là chìa khóa vạn năng giúp cuộc sống số của bạn trở nên đơn giản và phong cách hơn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;