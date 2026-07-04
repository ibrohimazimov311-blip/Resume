import React from 'react'
import './Hero.css'
import Navbar from '../navbar/Navbar'
import { TbBrandThreads } from 'react-icons/tb'
import { IoLogoGithub } from 'react-icons/io'
import { FaLinkedinIn } from 'react-icons/fa'
import itb__photo from '../../assets/ITB.png'
import Photo from '../../assets/Ibrohim_photo2.png'

function Hero() {
  return (
    <>
        <div className="hero__main">
            <Navbar/>

            <div className="hero__content">
                <div className="info__item">
                    <h3>Hi, I am</h3>
                    <h1>Ibrohim Azimov</h1>
                    <p>Front-end Developer / Beck-end Developer</p>

                    <div className="icons">
                        <div className="log"><TbBrandThreads /></div>
                        <div className="log"><IoLogoGithub /></div>
                        <div className="log"><FaLinkedinIn /></div>
                    </div>
                </div>
                <div className="img__item">
                    <img src={Photo} alt="img" />
                </div>
            </div>

        </div>

         <div className="itb__content">
                <div className="item1">
                    <h1>IT BERRIES</h1>

                    <p>I am a Full Stack Developer specializing in both Frontend and Backend development. I have worked on a wide range of <br /> projects, building modern, responsive, and scalable web applications. I enjoy solving complex problems, learning new <br /> technologies, and continuously improving my skills to create high-quality digital solutions.</p>

                    <button>READ MORE</button>
                </div>
                <div className="item2">
                    <img src={itb__photo} alt="itb" />
                </div>
            </div>
    </>
  )
}

export default Hero
