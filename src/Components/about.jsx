import { Components } from "react"
import './Style.css'
import person from "../assets/pfp image (1).webp";



export function About(){
    return(
        <div className="AboutMe" id="aboutme">
            <div className="person">
                <img src={person} width={450} height={450} />
            </div>
            <div className="aboutInfo">
                <h1>About Me</h1>
                <p>
                    Hi, I'm Abdoullah Saif, a passionate Front-End Developer dedicated to building modern, responsive, and user-friendly websites. I enjoy transforming creative ideas into interactive web experiences using clean code and modern development practices.
                </p>
                <p className="shortBio">
                    I'm a Computer Science student with a strong interest in front-end development and web technologies. I continuously improve my skills in HTML, CSS, JavaScript, React, and Tailwind CSS by building real-world projects and exploring modern UI/UX design trends. My goal is to create fast, accessible, and visually appealing websites that provide an excellent user experience while growing as a professional developer
                </p>
            </div>
        </div>
    )
}