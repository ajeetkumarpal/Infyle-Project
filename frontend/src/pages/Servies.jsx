import React from "react";
import { motion as _motion } from "framer-motion";
import { BiLogoPlayStore } from "react-icons/bi";
import { AiOutlineApple } from "react-icons/ai";

const Servies = () => {
  return (
    <div className="flex flex-col px-4 sm:px-6 md:px-8 lg:px-28 py-8 sm:py-10 md:py-12">

   
      <_motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false, amount: 0.3 }}
        className="
          text-2xl sm:text-3xl md:text-3xl lg:text-4xl 
          font-semibold 
          my-3 sm:my-4 md:my-5 
          text-gray-700 
          text-center
        "
      >
        Get Our App on Your Device
      </_motion.h1>

     
      <_motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: false, amount: 0.3 }}
        className="
          text-gray-600 
          text-center 
          mb-6 sm:mb-8 md:mb-10 
          text-sm sm:text-base md:text-base lg:text-lg
          px-2 sm:px-4 md:px-8 lg:px-16
          leading-relaxed
        "
      >
        Download our application from Play Store or App Store and start learning
        anytime, anywhere. Access courses, track progress, and stay connected
        with ease.
      </_motion.p>

   
      <_motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="
          flex flex-col sm:flex-row 
          gap-4 sm:gap-5 md:gap-6 
          justify-center items-center 
          mt-4 sm:mt-6 md:mt-8 
          mb-12 sm:mb-16 md:mb-20 lg:mb-24
        "
      >

     
        <_motion.div
          whileHover={{ scale: 1.05 }}
          className="
            flex flex-row 
            justify-center 
            bg-gray-950 
            text-white 
            rounded-lg 
            items-center 
            gap-2 sm:gap-2 md:gap-3 
            border border-gray-500 
            py-2 sm:py-1.5 md:py-2 
            px-4 sm:px-5 md:px-6 
            cursor-pointer
            w-full sm:w-auto
            transition-all duration-300
          "
        >
          <AiOutlineApple className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          <div className="flex flex-col">
            <div className="text-white text-xs sm:text-sm">Available on the</div>
            <span className="text-white font-bold text-base sm:text-lg md:text-xl">App Store</span>
          </div>
        </_motion.div>

  
        <_motion.div
          whileHover={{ scale: 1.05 }}
          className="
            flex flex-row 
            justify-center 
            bg-gray-950 
            text-white 
            rounded-lg 
            items-center 
            gap-2 sm:gap-2 md:gap-3 
            border border-gray-500 
            py-2 sm:py-1.5 md:py-2 
            px-4 sm:px-5 md:px-6 
            cursor-pointer
            w-full sm:w-auto
            transition-all duration-300
          "
        >
          <BiLogoPlayStore className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          <div className="flex flex-col">
            <div className="text-white text-xs sm:text-sm">GET IT ON</div>
            <span className="text-white font-bold text-base sm:text-lg md:text-xl">Google Play</span>
          </div>
        </_motion.div>

      </_motion.div>
    </div>
  );
};

export default Servies;
