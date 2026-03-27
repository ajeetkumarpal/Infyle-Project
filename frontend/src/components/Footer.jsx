
import React from 'react'
import { motion as _motion } from "framer-motion"

const Footer = () => {
  return (
    <div className="bg-red-950 py-4 sm:py-5 md:py-6 lg:py-8 px-4 sm:px-6 md:px-8 lg:px-28 overflow-hidden">
      
      <_motion.div
        initial={{ scaleX: 1.6, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.5 }}
        className="
          text-center 
          font-bold 
          text-white 
          tracking-wider
          text-xs sm:text-sm md:text-base lg:text-base
          leading-relaxed
        "
      >
        © 2026 Your Infyle Technology | All rights reserved.
      </_motion.div>

    </div>
  )
}

export default Footer