import React from 'react'
import { Link } from 'react-scroll';
const links = [
  { link: "Projects", section: "projects" },
];
const AboutMeText = () => {
  return (
    <div className='flex flex-col md:items-start sm:items-center md:text-left sm:text-center'>
        <h2 className='text-6xl text-cyan mb-10'> About Me </h2>
        <p className='text-white'> I’m a passionate engineering student in computer science with a strong focus on building clean, responsive, and user-friendly interfaces using modern 
            technologies like React, Tailwind CSS, Vite, C++,ext... I enjoy bringing ideas to life through code and have worked on projects ranging from 
            health tech applications to interactive portfolios. Outside of coding, I actively participate in tech communities such as IEEE and AIESEC, 
            and I've taken part in developer events like Hackwarts by Google Developer Group ISSATSo. I'm always eager to learn, collaborate, and contribute to meaningful digital solutions.</p>
        <Link  to="projects"
        smooth={true}
        duration={500}
        offset={-130}
         className='border border-pink rounded-full py-2 px-4 text-lg flex items-center mt-10 hover:bg-pink transition-all duration-500 cursor-pointer md:self-start sm:self-center text-white hover:text-grey '> My Projects</Link>
    </div>
  )
}

export default AboutMeText