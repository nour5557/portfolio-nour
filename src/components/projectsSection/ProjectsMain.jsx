import React from 'react'
import ProjectsText from './ProjectsText'
import SingleProject from './SingleProject'
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const projects = [
  {
    name: "Super Tounsi",
    year: "2023-2024",
    align: "right",
    image: "../../public/images/website-img-1.jpg",
    link: "#",
  },
  {
    name: "Well-Ness",
    year: "Sept2024-janv2025",
    align: "left",
    image: "../../public/images/website-img-2.webp",
    link: "#",
  },
  {
    name: "Vaxera",
    year: "Mars2025-may2025",
    align: "right",
    image: "../../public/images/website-img-3.png",
    link: "#",
  },
];
const ProjectsMain = () => {
  return (
    <div id="projects" className="max-w-[1200px] mx-auto px-4">
      <motion.div
        variants={fadeIn("top", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}>
        <ProjectsText />
      </motion.div>        
      <div className="flex flex-col gap-20 max-w-[900px] mx-auto mt-12">
            {projects.map((project, index) => {
                return (<SingleProject key={index} name={project.name} year={project.year} align={project.align} image={project.image}/>
          );
        })}
        </div>
    </div>
  )
}

export default ProjectsMain