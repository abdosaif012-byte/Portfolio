import { Components } from "react"
import './Style.css'

import logo from "../assets/Saif logo (1).png";

export function Header(){
    return(
        
      <header className="TopNavBar">
       
        <div className="logo">
            <a href=".hero">
                <img src={logo} alt="Logo" width={240} height={80}/>
            </a>
        </div>
        <div className="navLinks">
            <a href=".hero" >Home</a>
            <a href=".AboutMe" >About</a>
            <a href="#" >Skills</a>
            <a href="#" >Projects</a>
            <a href="#" >Contact</a>
        </div>
      </header>
    );
}