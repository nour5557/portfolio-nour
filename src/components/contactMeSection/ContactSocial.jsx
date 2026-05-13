import React from 'react'
import SingleContactSocial from './SingleContactSocial'
import { BsGithub } from "react-icons/bs";
import { GrLinkedin } from "react-icons/gr";
import { GrInstagram } from "react-icons/gr";
const ContactSocial = () => {
  return (
    <div className='flex gap-4'>
        <SingleContactSocial link='https://github.com' Icon={BsGithub} />
        <SingleContactSocial link='https://www.linkedin.com' Icon={GrLinkedin} />
        <SingleContactSocial link='https://www.instagram.com/nour.soussou' Icon={GrInstagram} />
    </div>
  )
}

export default ContactSocial