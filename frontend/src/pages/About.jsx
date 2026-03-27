import React from "react";
import { motion as _motion } from "framer-motion";
import about from "../assets/about.jpg";

const About = () => {
  return (
    <div className="flex flex-col md:flex-row px-4 md:px-10 lg:px-28 py-10 md:py-14 gap-8  items-center">

      <_motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="w-full md:w-[55%]"
      >
        <_motion.img
          src={about}
          alt="about"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="w-full h-[45vh] md:h-[50vh] lg:h-[58vh] object-cover object-center border-2 border-gray-400 rounded-md p-1 shadow-lg"
        />
      </_motion.div>

      <_motion.div
        className="w-full md:w-[45%] lg:w-[40%] flex flex-col px-2 md:px-0 lg:px-4 justify-center text-center md:text-left"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <_motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-600 text-2xl md:text-2xl lg:text-3xl font-extrabold mb-4"
        >
          About Us
        </_motion.h2>

        <_motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-gray-700 text-sm lg:text-base leading-relaxed"
        >
          We provide industry-focused training designed to build strong technical skills through practical learning and real-world projects. Our programs are structured to match current industry requirements, gain hands-on experience and a clear understanding of core concepts.
        </_motion.p>

        <_motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-gray-700 mt-4 md:mt-3 lg:mt-5 text-sm md:text-sm lg:text-base leading-relaxed"
        >
          Our goal is to guide students with the right knowledge, confidence, and support to become job-ready professionals.
        </_motion.p>

        <_motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col md:flex-row gap-4 mt-5 md:mt-5 lg:mt-6 justify-center md:justify-start"
        >
          <button className="h-12 md:h-12 lg:h-14 w-full md:w-32 lg:w-36 bg-gray-900 border border-black font-semibold text-white hover:scale-105 transition text-sm cursor-pointer">
            Enroll Now
          </button>

          <button className="h-12 md:h-12 lg:h-14 w-full md:w-32 lg:w-36 bg-gray-900 border border-black font-semibold text-white hover:scale-105 transition text-sm cursor-pointer">
            Support
          </button>
        </_motion.div>

      </_motion.div>
    </div>
  );
};

export default About;