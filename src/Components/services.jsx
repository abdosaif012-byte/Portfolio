import { Components } from "react"
import './Style.css'


export function Services(){
    return(
        <div className="services" id="services">
            <h1>Services</h1>
            <p id="slogan">Specialized solutions for high-fidelity digital challenges.</p>
            <div className="cards">
            <div className="card1">
            <div className="icon">
                <i class="fa-solid fa-desktop"></i>
            </div>
            <h3>Web Development</h3>
            <p>Building scalable, high-performance web applications using modern frameworks and optimized architectures.</p>
            </div>
            <div className="card2">
                <div className="icon">
                    <i class="fa-brands fa-figma"></i>
                </div>
                <h3>UI/UX Design</h3>
                <p>Designing sophisticated user interfaces with a focus on usability, accessibility, and high-end aesthetics using Figma.</p>
            </div>
            <div className="card3">
                <div className="icon">
                    <i class="fa-solid fa-mobile-screen-button"></i>
                </div>
                <h3>Mobile App Dev</h3>
                <p>Creating seamless cross-platform mobile experiences that feel native and perform beautifully on all devices.</p>
            </div>
            </div>
           
        </div>
    )
}