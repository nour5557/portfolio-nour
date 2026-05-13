import { FaHtml5 } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiCss3 } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io";
import { RiReactjsFill } from "react-icons/ri";
import { SiCplusplus } from "react-icons/si";
import SingleSkill from './SingleSkill';
import { SiC } from "react-icons/si"; 
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const skills= [
    {
        skill:'HTML',
        icon: FaHtml5,
    },
    {
        skill:'CSS',
        icon: SiCss3,
    },
    {
        skill:'TailwindCSS',
        icon: RiTailwindCssFill,
    },
    {
        skill:'JavaScript',
        icon: IoLogoJavascript,
    },
    {
        skill:'ReactJS',
        icon: RiReactjsFill,
    },
    {
        skill:'C',
        icon: SiC,
    },
    {
        skill:'C++',
        icon: SiCplusplus,
    }
    ]
const AllSkillsSM = () => {
  return (
    <div className="grid md:gri-cols- sm:grid-cols-2 gap-12 my-12">
        {skills.map((item,index)=>{
        return (
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.7 }}
            key={index}
            className="flex flex-col items-center"
          >
            <item.icon className="text-7xl text-pink" />
            <p className="text-center mt-4 text-white">{item.skill}</p>
          </motion.div>
        );
        })}
    </div>
  )
}

export default AllSkillsSM