import React, { useState, useEffect } from "react";
import { motion as _motion } from "framer-motion";

import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";
import banner6 from "../assets/banner6.jpg";
import banner5 from "../assets/banner5.jpg";

import About from "../pages/About";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  Mousewheel,
  Autoplay,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/mousewheel";
import "swiper/css/autoplay";

import Contacts from "../pages/Contacts";
import Certification from "./Certification";
import FAQ from "./FAQ";

const LandingPage = () => {
  const [openModel, setOpenModel] = useState(false);

  useEffect(() => {
    document.body.style.overflow = openModel ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openModel]);

  return (
    <>
      <div className={`flex flex-col ${openModel ? "opacity-20" : ""}`}>

        <_motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="w-full h-[55vh] md:h-[70vh] lg:h-[74vh] bg-gray-900 border border-gray-400 relative"
        >
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, Mousewheel, Autoplay]}
            slidesPerView={1}
            navigation={{
              nextEl: ".custom-next",
              prevEl: ".custom-prev",
            }}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            mousewheel={{
              sensitivity: 0.5,
              forceToAxis: true,
              thresholdDelta: 50,
              thresholdTime: 500,
            }}
            pagination={{ clickable: true }}
            loop
            speed={800}
            className="h-full w-full"
          >
            {[banner1, banner6, banner5, banner3, banner2].map((img, i) => (
              <SwiperSlide key={i}>
                <img src={img} className="w-full h-full object-cover" alt="banner" />
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="custom-prev absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-9 md:h-9 bg-amber-900/80 rounded-full text-amber-200 flex items-center justify-center hover:bg-amber-800 transition">
            ❮
          </button>

          <button className="custom-next absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-9 md:h-9 bg-amber-900/80 rounded-full text-amber-200 flex items-center justify-center hover:bg-amber-800 transition">
            ❯
          </button>
        </_motion.div>

        <_motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-xl md:text-3xl text-gray-600 text-center font-bold pt-8 px-4"
        >
          Student Placement Plan
        </_motion.h1>

        <div className="px-4 md:px-10 lg:px-28 py-8 text-gray-500">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Career Counseling & Course Selection",
                desc: "Get expert guidance to choose the right career path and course based on your interests, skills, and future goals.",
              },
              {
                title: "Hands-on Live Projects",
                desc: "Gain practical experience by working on real-world projects that help understand industry standards and build confidence.",
              },
              {
                title: "Assignments & Skill Assessment",
                desc: "Improve your skills with regular assignments and assessments designed to track your progress and strengthen your knowledge.",
              },
            ].map((item, i) => (
              <_motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 + i * 0.1 }}
                className="px-6 py-5 bg-amber-50 border border-amber-200 rounded-md"
              >
                <h3 className="text-gray-700 font-bold text-base md:text-lg py-2">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base">{item.desc}</p>
              </_motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {[
              {
                title: "Interview Preparation & Job Guidance",
                desc: "Prepare for job interviews with mock sessions, resume support, and expert guidance to help you succeed with confidence.",
              },
              {
                title: "Career Opportunities & Alumni Outcomes",
                desc: "Discover career opportunities after course completion and get inspired by the success stories of our alumni.",
              },
            ].map((item, i) => (
              <_motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 + i * 0.1 }}
                className="px-6 py-5 bg-amber-50 border border-amber-200 rounded-md"
              >
                <h3 className="text-gray-700 font-bold text-base md:text-lg py-2">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base">{item.desc}</p>
              </_motion.div>
            ))}
          </div>
        </div>

        <About />
        <FAQ />
        <Certification />
      </div>

      {openModel && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="w-full max-w-md px-4">
            <Contacts setOpenModel={setOpenModel} />
          </div>
        </div>
      )}
    </>
  );
};

export default LandingPage;