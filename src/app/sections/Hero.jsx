"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const slides = [
  {
    id: 1,
    title: "Tropical Paradise",
    img: "/images/car-1.png",
  },
  {
    id: 2,
    title: "City Nights",
    img: "/images/car-2.png",
  },
  {
    id: 3,
    title: "Mountain View",
    img: "/images/car-3.png",
  },
];


export default function Hero (){

    return (
      <section className='hero'>
        <div className="wrapper flex h-[80dvh]">
          <div className="left-wrapper w-[30%]">
            <h1 className="uppercase text-4xl font-montserrat mb-4">Discoverrr Your Next Adventure</h1>
          </div>
          <div className="right-wrapper w-[70%]">
            <Swiper spaceBetween={0} slidesPerView={1} loop={true} className='h-[100%]'>
              {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div className="relative flex items-center justify-center h-[100%]">
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className=" h-full object-cover" />
                    <div className="inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <h2 className="uppercase text-2xl font-montserrat text-white text-center"> {slide.title} </h2>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

  );

}