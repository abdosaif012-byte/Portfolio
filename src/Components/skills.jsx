import { Components } from "react"
import './Style.css'

export function Skills(){
    return(
        <div className="skills" id="skills">
            <h1>Skills</h1>
            <div className="skillCard">
            <div className="skill">
                <div className="skillIcon">
                    <i class="fa-brands fa-html5"></i>
                </div>
                <h4>HTML5</h4>
            </div>
            <div className="skill">
                <div className="skillIcon">
                    <i class="fa-brands fa-css3"></i>
                </div>
                <h4>CSS3</h4>
            </div>
            <div className="skill">
                <div className="skillIcon">
                    <i class="fa-brands fa-js"></i>
                </div>
                <h4>JavaScript</h4>
            </div>
            <div className="skill">
                <div className="skillIcon">
                    <i class="fa-brands fa-bootstrap"></i>
                </div>
                <h4>Bootstrap</h4>
            </div>
            <div className="skill">
                <div className="skillIcon">
                    <i class="fa-brands fa-git-alt"></i>
                </div>
                <h4>Git</h4>
            </div>
            <div className="skill">
                
                <div className="skillIcon">
                    <i class="fa-brands fa-github"></i>
                </div>
                <h4>GitHub</h4>
            </div>
            <div className="skill">
                <div className="skillIcon">
                    <i class="fa-solid fa-mobile-button"></i>
                </div>
                <h4>Responsive Design</h4>
            </div>
            </div>
        </div>
    )
}