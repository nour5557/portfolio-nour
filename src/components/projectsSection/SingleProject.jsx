import React from 'react'
import { BiSolidRightTopArrowCircle } from "react-icons/bi";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SingleProject = ({ name, year, align, image, link }) => {
  return (
    <motion.div
      variants={fadeIn("top", 0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.1 }}
      className={`flex w-full sm:flex-col-reverse items-center gap-8 ${align === "left" ? "md:flex-row" : "md:flex-row-reverse" } justify-end sm:flex-col`}>
      <div>
        <h2 className="md:text-3xl sm:text-2xl text-pink ">{name}</h2>
        <h2 className={`text-xl font-thin text-white font-special sm:text-center ${align === "left" ? "md:text-right" : "md:text-left"}`}>{year}</h2>
        <a href={link} className={`text-lg flex gap-2 items-center text-cyan hover:text-pink transition-all duration-500 cursor-pointer sm:justify-self-center ${
            align === "left" ? "md:justify-self-end" : "md:justify-self-start"}`}>View <BiSolidRightTopArrowCircle /></a>
      </div>
      <div className="relative max-h-[220px] max-w-[400px] rounded-xl overflow-hidden hover:scale-110 transform transition-all duration-500 border border-white">
        <img
          src={image}
          alt="Project Image"
          className="w-full h-full object-cover block"
        />
        <div className="absolute inset-0 bg-cyan opacity-50 hover:opacity-0 transition-all duration-500 md:block sm:hidden z-10"></div>
      </div>

    </motion.div>
  )
}

export default SingleProject