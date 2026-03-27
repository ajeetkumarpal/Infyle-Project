import React from "react";
import { motion as _motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/mousewheel";
import "swiper/css/autoplay";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
};

const Certification = () => {
  return (
    <div className="py-4  md:py-8 overflow-visible overflow-x-hidden px-4  md:px-10 lg:px-28">
      <_motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false, amount: 0.3 }}
        className="
          text-xl  md:text-3xl lg:text-3xl 
          text-gray-800 
          text-center 
          font-bold 
          pt-6  md:pt-10
          px-2
        "
      >
        Build Your Career with Our Certification
      </_motion.h1>

      <_motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: false, amount: 0.3 }}
        className="
          text-gray-200
          text-center 
          font-semibold
          my-3 md:my-5 
          text-sm  md:text-base
          px-2  md:px-8
          leading-relaxed
        "
      >
        Gain the skills and certification needed to access job opportunities in
        top IT companies.
      </_motion.p>

      <_motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="py-4  md:py-6"
      >
        <Swiper
          modules={[Mousewheel, Autoplay]}
          spaceBetween={12}
          slidesPerView={2}
          breakpoints={{
           
            480: {
              slidesPerView: 2,
              spaceBetween: 12,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 18,
            },
          
          }}
          autoplay={{ delay: 1200, disableOnInteraction: false }}
          mousewheel={{
            sensitivity: 0.5,
            releaseOnEdges: false,
            forceToAxis: true,
            thresholdDelta: 50,
            thresholdTime: 500,
          }}
          loop={true}
          speed={800}
        >
          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-gray-900 
                font-bold 
                text-xl  md:text-3xl lg:text-4xl 
                text-center 
                bg-amber-200 
                py-4  md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Data™
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-red-800 
                font-bold 
                text-base  md:text-2xl lg:text-2xl 
                text-center 
                bg-amber-200 
                py-4  md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Tech Mahindra
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-gray-400 
                font-bold 
                text-base  md:text-2xl lg:text-2xl 
                text-center 
                bg-amber-200 
                py-4 md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Trantor
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-blue-600 
                font-extrabold 
                text-xl  md:text-3xl lg:text-4xl 
                text-center 
                bg-amber-200 
                py-4 sm:py-5 md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              IBM
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-gray-600 
                font-semibold 
                text-lg  md:text-2xl lg:text-3xl 
                text-center 
                bg-amber-200 
                py-4  md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Codobux
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-black 
                font-bold 
                text-base  md:text-2xl lg:text-2xl 
                text-center 
                bg-amber-200 
                py-4  md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Foxbegin
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-gray-500 
                font-extrabold 
                text-xl md:text-3xl lg:text-4xl 
                text-center 
                bg-amber-200 
                py-4 md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Deloitte
            </_motion.div>
          </SwiperSlide>

          <SwiperSlide>
            <_motion.div
              variants={item}
              className="
                text-red-600 
                font-bold 
                text-base  md:text-2xl lg:text-2xl 
                text-center 
                bg-amber-200 
                py-4 md:py-6 
                rounded-xl 
                px-2
                truncate
              "
            >
              Net Solutions
            </_motion.div>
          </SwiperSlide>
        </Swiper>
      </_motion.div>
    </div>
  );
};

export default Certification;
