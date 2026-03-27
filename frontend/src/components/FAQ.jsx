import React from 'react';
import { motion as _motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25, 
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 }
};

const FAQ = () => {
  return (
    <div className="flex flex-col px-4 md:px-10 lg:px-28 py-8 text-gray-700">

      <_motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-xl md:text-3xl lg:text-3xl px-4 md:px-8 lg:px-10 py-8 text-center text-gray-600 font-bold"
      >
        Frequently Asked Questions
      </_motion.h1>

      <_motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        className="flex flex-col w-full"
      >

        <_motion.details
          variants={item}
          className="w-full md:w-[90%] mx-auto group border border-gray-200 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl md:rounded-2xl p-2 mb-4"
        >
          <summary className="font-semibold text-sm md:text-[1.1rem] text-gray-800 cursor-pointer list-none flex items-center justify-between p-3">
            <span className="pr-2">What courses do you offer?</span>
            <span className="text-gray-500 group-open:rotate-180 transition-transform text-sm">▼</span>
          </summary>
          <div className="border-t border-gray-200 mt-2 pt-4 pb-2 px-3">
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li>We offer a variety of industry-focused courses designed to match current market demand.</li>
              <li>Our programs include practical training and updated curriculum to help you build job-ready skills.</li>
            </ul>
          </div>
        </_motion.details>

        <_motion.details 
          variants={item} 
          className="w-full md:w-[90%] mx-auto group border border-gray-200 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl md:rounded-2xl p-2 mb-4"
        >
          <summary className="font-semibold text-sm md:text-[1.1rem] text-gray-800 cursor-pointer list-none flex items-center justify-between p-3">
            <span className="pr-2">Do you provide certificates after completion?</span>
            <span className="text-gray-500 group-open:rotate-180 transition-transform text-sm">▼</span>
          </summary>
          <div className="border-t border-gray-200 mt-2 pt-4 pb-2 px-3">
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li>Yes, we provide certificates after successful course completion.</li>
              <li>These certificates help you showcase your skills and improve your chances of getting better job opportunities.</li>
            </ul>
          </div>
        </_motion.details>

        <_motion.details 
          variants={item} 
          className="w-full md:w-[90%] mx-auto group border border-gray-200 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl md:rounded-2xl p-2 mb-4"
        >
          <summary className="font-semibold text-sm md:text-[1.1rem] text-gray-800 cursor-pointer list-none flex items-center justify-between p-3">
            <span className="pr-2">Are the classes online or offline?</span>
            <span className="text-gray-500 group-open:rotate-180 transition-transform text-sm">▼</span>
          </summary>
          <div className="border-t border-gray-200 mt-2 pt-4 pb-2 px-3">
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li>We offer both online and offline learning options.</li>
              <li>You can choose the mode that suits you best, along with flexible schedules and access to learning materials.</li>
            </ul>
          </div>
        </_motion.details>

        <_motion.details 
          variants={item} 
          className="w-full md:w-[90%] mx-auto group border border-gray-200 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl md:rounded-2xl p-2 mb-4"
        >
          <summary className="font-semibold text-sm md:text-[1.1rem] text-gray-800 cursor-pointer list-none flex items-center justify-between p-3">
            <span className="pr-2">Will I get job support after the course?</span>
            <span className="text-gray-500 group-open:rotate-180 transition-transform text-sm">▼</span>
          </summary>
          <div className="border-t border-gray-200 mt-2 pt-4 pb-2 px-3">
            <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
              <li>Yes, we provide complete job assistance including interview preparation, resume building.</li>
              <li>Expert guidance to help you apply and succeed in job opportunities.</li>
            </ul>
          </div>
        </_motion.details>

        <_motion.details 
          variants={item} 
          className="w-full md:w-[90%] mx-auto group border border-gray-200 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl p-2 mb-3"
        >
          <summary className="font-semibold text-sm md:text-[1.1rem] text-gray-800 cursor-pointer list-none flex items-center justify-between p-2">
            <span className="pr-2">Do I need prior experience to join?</span>
            <span className="text-gray-500 group-open:rotate-180 transition-transform text-xs">▼</span>
          </summary>
          <div className="border-t border-gray-200 mt-2 pt-3 pb-2 px-2">
            <ul className="list-disc pl-4 space-y-1.5 text-gray-700 text-xs md:text-base">
              <li>No, prior experience is not required.</li>
              <li>Our courses are beginner-friendly and start from the basics, making it easy for anyone to learn and grow.</li>
            </ul>
          </div>
        </_motion.details>

      </_motion.div>
    </div>
  );
}

export default FAQ;
