import { Components } from "react";
import "./Style.css";
import VSClogin from "../assets/Vs Code Apparels Sticker.jfif";
import Uber from "../assets/Uber.webp";
import Weather from "../assets/Weather App Redesign.jfif";
import Ecommerce from "../assets/ecommerce.webp";
import Portfolio from "../assets/Bazil - Portfolio - Awwwards Honorable Mention.webp";
import TaskManger from "../assets/Virtus - Task Manager.webp";

export function Projects() {
  return (
    <div className="projects" id="projects">
      <div className="prjTxt">
        <h1> Projects</h1>
        <p>A showcase of technical complexity and design precision.</p>
        
          <div className="prjContainer">
            <div className="prjCard">
              <div className="prjImg">
                <img
                  src={VSClogin}
                  alt="Login Project"
                  width={360}
                  height={280}
                />
              </div>
              <div className="prjName">
                <h2>Login Page</h2>
              </div>
              <div className="prjTech">
                <p>HTML</p>
                <p>CSS</p>
                <p>JavaScript</p>
              </div>
              <div className="prjBtn">
                <button className="Demo">Live Demo</button>
                <button className="GitHub">GitHub</button>
              </div>
            </div>

            {/* Project 2 */}
            <div className="prjCard">
              <div className="prjImg">
                <img src={Uber} alt="Drivo Project" width={360} height={280} />
              </div>
              <div className="prjName">
                <h2>Drivo Car Booking</h2>
              </div>
              <div className="prjTech">
                <p>HTML</p>
                <p>CSS</p>
                <p>JS</p>
              </div>
              <div className="prjBtn">
                <button className="Demo">Live Demo</button>
                <button className="GitHub">GitHub</button>
              </div>
            </div>

            {/* Project 3 */}
            <div className="prjCard">
              <div className="prjImg">
                <img
                  src={Portfolio}
                  alt="CodeX Project"
                  width={360}
                  height={280}
                />
              </div>
              <div className="prjName">
                <h2>Portfolio</h2>
              </div>
              <div className="prjTech">
                <p>React</p>
                <p>CSS</p>
                <p>Tailwind</p>
              </div>
              <div className="prjBtn">
                <button className="Demo">Live Demo</button>
                <button className="GitHub">GitHub</button>
              </div>
            </div>

            {/* Project 4 */}
            <div className="prjCard">
              <div className="prjImg">
                <img src={Weather} alt="Weather App" width={360} height={280} />
              </div>
              <div className="prjName">
                <h2>Weather Dashboard</h2>
              </div>
              <div className="prjTech">
                <p>React</p>
                <p>API</p>
                <p>CSS</p>
              </div>
              <div className="prjBtn">
                <button className="Demo">Live Demo</button>
                <button className="GitHub">GitHub</button>
              </div>
            </div>

            {/* Project 5 */}
            <div className="prjCard">
              <div className="prjImg">
                <img
                  src={Ecommerce}
                  alt="E-Commerce Project"
                  width={360}
                  height={280}
                />
              </div>
              <div className="prjName">
                <h2>E-Commerce Store</h2>
              </div>
              <div className="prjTech">
                <p>React</p>
                <p>API</p>
                <p>JavaScript</p>
              </div>
              <div className="prjBtn">
                <button className="Demo">Live Demo</button>
                <button className="GitHub">GitHub</button>
              </div>
            </div>

            {/* Project 6 */}
            <div className="prjCard">
              <div className="prjImg">
                <img
                  src={TaskManger}
                  alt="Task Manager"
                  width={360}
                  height={280}
                />
              </div>
              <div className="prjName">
                <h2>Task Manager</h2>
              </div>
              <div className="prjTech">
                <p>React</p>
                <p>Local Storage</p>
                <p>CSS</p>
              </div>
              <div className="prjBtn">
                <button className="Demo">Live Demo</button>
                <button className="GitHub">GitHub</button>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
