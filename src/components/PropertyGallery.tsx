import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Thumbs, Navigation } from "swiper/modules";
import { useState } from "react";

import "swiper/css";
import "swiper/css/thumbs";



export default function PropertyGallery({ images }: { images: string[] }) {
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

      {images.length > 1 && <Swiper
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
      </Swiper>}
    </div>
  );
}