"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from "framer-motion";
import 'swiper/css';
import 'swiper/css/scrollbar';
import { Scrollbar } from 'swiper/modules';

const HeaderBanner = ()=>{
return(
    <>
     <Swiper
        scrollbar={{
          hide: true,
        }}
        modules={[Scrollbar]}
        className="mySwiper md:h-[calc(100vh-150px)] h-auto"
      >
        
        
        <SwiperSlide className="md:h-[calc(100vh-150px)] h-auto bg-[#E0F7FA] flex items-center justify-center">
           <main className="flex flex-col items-center justify-center px-6 md:flex-row md:justify-around py-12">
        <motion.div
          className="text-center md:text-left md:max-w-md"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl font-bold text-[#004D40] mb-4">Empower Your Future</h1>
          <p className="text-lg text-[#00695C] mb-6">
            Learn from experts. Build real skills. Reach your goals.
          </p>
          <button className="bg-[#FFB300] hover:bg-[#FFA000] text-black px-6 py-2 rounded-xl">
            Get Started
          </button>
        </motion.div>

        <motion.img
          src="/hero-section.png"
          alt="Hero Person"
          className="rounded-full   md:h-96 h-auto  object-cover mx-8 my-8"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
        />

        <motion.div
          className="text-center md:text-right md:max-w-md"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-2xl font-semibold text-[#004D40] mb-4">Personalized Coaching</h2>
          <p className="text-md text-[#00695C]">
            Tailored programs to fit your journey. Online or offline—your success, your way.
          </p>
        </motion.div>
      </main>
        </SwiperSlide>
      <SwiperSlide className="md:h-[calc(100vh-150px)] h-auto bg-[#00796B] flex items-center justify-center">
          <img src='/header-vector.png' className='w-full h-full'/>
        </SwiperSlide>
      </Swiper>
    </>
);
}
export default HeaderBanner;