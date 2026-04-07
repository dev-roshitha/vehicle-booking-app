"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const slides = [
  {
    id: 1,
    title: "Tropical Paradise",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "City Nights",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Mountain View",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Tropical Paradise slide four",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
];


export default function Hero (){

    return (
    <Swiper spaceBetween={0} slidesPerView={1} loop={true}>
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div className="relative h-screen">
            <img
              src={slide.img}
              alt={slide.title}
              className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
              <h2 className="uppercase text-2xl font-montserrat text-white text-center"> {slide.title} </h2>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );

}