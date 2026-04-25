import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Thumbs, Navigation } from "swiper/modules";
import { useState } from "react";

import "swiper/css";
import "swiper/css/thumbs";


const images = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=250&fit=crop",
];

export default function PropertyGallery() {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="w-full mt-10">
      <Swiper
        modules={[Thumbs, Pagination, Navigation]}
        thumbs={{ swiper: thumbsSwiper }}
        slidesPerView={1}
        
        className="h-[260px]"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img src={img} className="w-full h-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        onSwiper={setThumbsSwiper}
        slidesPerView={3}
        spaceBetween={10}
        className="mt-2 h-[100px]"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img src={img} className="w-full h-full object-cover" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}