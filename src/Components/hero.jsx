import { Components } from "react"
import './Style.css'
import person from "../assets/pfp image (1).webp";
import CV from "../Components/Abdoullah_Ali_Saif_FlowCV_Resume_2026-07-23 (1).pdf"
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { Contact } from './contact'


export function HeroSection(){
    return(
        <div className="hero" id="hero" >
            <div className="information">
                <span className="freelance">Available for freelance</span>
                <h1 className="fullName">I'am Abdoullah Saif,</h1>
                <span className="jobtitle">Front-End<br></br> Developer</span>
                <p className="description">
                    I’m a passionate Frontend Developer who loves turning designs into functional and engaging websites. I build responsive interfaces with a focus on performance, usability, and delivering smooth user experiences.
                </p>
                <div className="heroBtn">
                    <a href="#contactForm">

                    <button className="HireMe">
                        Hire Me
                    </button>
                    </a>
                    <a href={CV} download="abdoullah-ali-saif-cv (1).pdf">

                    <button className="DownloadCv">
                        Download CV
                    </button>
                    </a>
                </div>
                <div className="Herosocial">
                    <a href="https://www.facebook.com/abdoullah.alisaif.3" target="blank">
                        <FaFacebook/>
                    </a>
                    <a href="https://github.com/abdosaif012-byte" target="blank">
                        <FaGithub/>
                    </a>
                    <a href="https://www.linkedin.com/in/abdoullah-saif-a8a0b7343/" target="blank">
                        <FaLinkedin/>
                    </a>
                </div>
            </div>
            <div className="person">
            <img src={person} width={550} height={550} />
            </div>
        </div>
    )
}