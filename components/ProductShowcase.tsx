import React, { useState, useEffect } from 'react';
import { RingColor, Product } from '../types';
import { ShoppingCart, ChevronLeft, ChevronRight, Star, Info } from 'lucide-react';

const products: Product[] = [
  {
    id: '1',
    name: 'Min Ring Gold Edition',
    price: 350000,

    description: 'Vẻ đẹp sang trọng, đẳng cấp với lớp mạ vàng 18K bền bỉ. Mạch NFC lộ cơ khí độc đáo, biểu tượng của sự quyền quý.',
    imageUrl: 'Assets\\Ring_detail\\Gold_ring.png', // Gold placeholder (replaced)
    features: ['Mạ vàng 18K', 'Chip NFC Type 216']
  },
  {
    id: '2',
    name: 'Min Ring Silver Classic',
    price: 350000,

    description: 'Tinh tế, hiện đại, dễ dàng phối hợp với mọi trang phục. Chất liệu gốm Ceramic trắng bóng loáng.',
    imageUrl: 'Assets\\Ring_detail\\Sliver_ring.png', // Silver placeholder
    features: ['Gốm Ceramic', 'Chống xước tuyệt đối']
  },
  {
    id: '3',
    name: 'Min Ring Stealth Black',
    price: 350000,

    description: 'Mạnh mẽ, bí ẩn. Sự lựa chọn hoàn hảo cho phái mạnh với lớp phủ đen nhám Matte Black.',
    imageUrl: 'Assets\\Ring_detail\\Black_ring.png', // Black placeholder
    features: ['Đen nhám', 'Siêu nhẹ']
  },
  {
    id: '4',
    name: 'Min Ring Rose Gold',
    price: 390000,

    description: 'Ngọt ngào, quyến rũ. Món quà công nghệ tuyệt vời cho phái đẹp, kết hợp giữa trang sức và tiện ích.',
    imageUrl: 'Assets\\Ring_detail\\Pink_ring.png', // Rose Gold placeholder
    features: ['Vàng hồng', 'Thời trang']
  },
  {
    id: '5',
    name: 'Min Ring Ocean Blue',
    price: 350000,
    description: 'Nổi bật và cá tính với sắc xanh đại dương sâu thẳm. Tạo điểm nhấn khác biệt cho người đeo.',
    imageUrl: 'Assets\\Ring_detail\\Blue_ring.png', // Blue/Abstract placeholder
    features: ['Xanh Sapphire', 'Phát sáng nhẹ']
  }
];

const ProductShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(2); // Start with Black (middle)
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate every 5 seconds if user hasn't interacted recently
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % products.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const getProductStyle = (index: number) => {
    // Calculate distance from active index in a circular list
    const length = products.length;
    let distance = (index - activeIndex + length) % length;
    
    // Adjust distance to be -2, -1, 0, 1, 2 for easier logic
    if (distance > length / 2) distance -= length;

    const isActive = distance === 0;
    const isPrev = distance === -1;
    const isNext = distance === 1;

    let transform = 'translateX(0) scale(0.5) opacity(0)';
    let zIndex = 0;
    let opacity = 0;
    let blur = 'blur(10px)';

    if (isActive) {
      transform = 'translateX(0) scale(1) rotateY(0deg)';
      zIndex = 30;
      opacity = 1;
      blur = 'blur(0px)';
    } else if (isPrev) {
      transform = 'translateX(-120%) scale(0.8) rotateY(25deg)';
      zIndex = 20;
      opacity = 0.6;
      blur = 'blur(2px)';
    } else if (isNext) {
      transform = 'translateX(120%) scale(0.8) rotateY(-25deg)';
      zIndex = 20;
      opacity = 0.6;
      blur = 'blur(2px)';
    } else if (distance === -2 || distance === 2) {
       // Optional: Show far edges
      const dir = distance < 0 ? '-220%' : '220%';
      transform = `translateX(${dir}) scale(0.6) rotateY(${distance < 0 ? 45 : -45}deg)`;
      zIndex = 10;
      opacity = 0.3;
      blur = 'blur(5px)';
    }

    return { transform, zIndex, opacity, filter: blur };
  };

  const activeProduct = products[activeIndex];

  return (
    <section id="products" className="py-24 bg-[#020617] overflow-hidden relative min-h-[800px] flex flex-col justify-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Bộ Sưu Tập <span className="text-brand-gold">Min Ring</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Vuốt để khám phá các phiên bản màu sắc độc đáo.
          </p>
        </div>

        {/* 3D Slider Container */}
        <div className="relative h-[400px] flex items-center justify-center perspective-1000 mb-12">
          {products.map((product, index) => {
            const style = getProductStyle(index);
            return (
              <div
                key={product.id}
                onClick={() => setActiveIndex(index)}
                className="absolute w-[280px] h-[280px] md:w-[350px] md:h-[350px] transition-all duration-500 ease-out cursor-pointer origin-center"
                style={{
                  ...style,
                  transition: 'all 0.5s ease-out',
                }}
              >
                {/* Ring Image Card */}
                <div className={`relative w-full h-full rounded-full p-2 ${index === activeIndex ? 'ring-4 ring-brand-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.2)]' : ''} bg-gradient-to-b from-white/10 to-transparent backdrop-blur-sm border border-white/10`}>
                  <div className="w-full h-full rounded-full overflow-hidden bg-black/20 relative group">
                    {/* Simulated Background Removal & Filter based on product color for placeholders */}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-transform duration-700 ${index === activeIndex ? 'scale-110' : 'scale-100'} hover:scale-125`}
                      
                    />
                    
                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Controls */}
          <button 
            onClick={handlePrev}
            className="absolute left-0 md:left-4 top-1/2 -translate-y-1/2 p-3 bg-white/5 hover:bg-brand-gold hover:text-black rounded-full text-white transition-all z-40 backdrop-blur-md"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={handleNext}
            className="absolute right-0 md:right-4 top-1/2 -translate-y-1/2 p-3 bg-white/5 hover:bg-brand-gold hover:text-black rounded-full text-white transition-all z-40 backdrop-blur-md"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        {/* Active Product Details */}
        <div className="max-w-2xl mx-auto text-center animate-fade-in" key={activeIndex}>
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-sm font-bold mb-4 border border-brand-gold/30">
            <Star size={14} fill="currentColor" />  Edition
          </div>
          
          <h3 className="text-4xl font-bold text-white mb-4">{activeProduct.name}</h3>
          
          <div className="flex items-center justify-center gap-2 mb-6 text-gray-400 text-sm">
             {activeProduct.features.map((feature, idx) => (
               <React.Fragment key={idx}>
                 <span>{feature}</span>
                 {idx < activeProduct.features.length - 1 && <span className="w-1 h-1 rounded-full bg-gray-600"></span>}
               </React.Fragment>
             ))}
          </div>

          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            {activeProduct.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="text-3xl font-bold text-white">
              {activeProduct.price.toLocaleString('vi-VN')}₫
            </div>
            <div className="h-8 w-[1px] bg-gray-700 hidden sm:block"></div>
            <button className="bg-brand-gold text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-400 hover:scale-105 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center gap-2 w-full sm:w-auto justify-center">
              <ShoppingCart size={20} />
              Đặt Mua Ngay
            </button>
            <button className="bg-white/10 text-white px-6 py-4 rounded-full font-medium hover:bg-white/20 transition-all flex items-center gap-2 w-full sm:w-auto justify-center">
              <Info size={20} />
              Chi Tiết
            </button>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-8 bg-brand-gold' : 'w-2 bg-gray-700 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;