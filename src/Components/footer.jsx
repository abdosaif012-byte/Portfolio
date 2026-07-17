import { Components } from "react"
import "./Style.css";
import logo from "../assets/Saif logo (1).png";

export function Footer() {
  return (
    <footer className="Footer">
      <div className="footerLogo">
        <img src={logo} alt="Saif Logo" width={210} height={70}/>
      </div>

      <div className="footerLinks">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="footerSocial">
        <a href="https://www.facebook.com/abdoullah.alisaif.3" target="blank">
          <i className="fa-brands fa-facebook"></i>
        </a>

        <a href="https://github.com/abdosaif012-byte" target="blank">
          <i className="fa-brands fa-github"></i>
        </a>

        <a href="https://www.linkedin.com/in/abdoullah-saif-a8a0b7343/" target="blank">
          <i className="fa-brands fa-linkedin"></i>
        </a>

      </div>

      <p>© 2026 Abdoullah Saif. All Rights Reserved.</p>
    </footer>
  );
}
