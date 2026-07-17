import { Components } from "react";
import "./Style.css";
import client1 from "../assets/Sarah Johnson.webp"
import client2 from "../assets/Michael Anderson.webp"
import client3 from "../assets/Emily Davis.webp"
import client4 from "../assets/David Wilson.webp"

export function Clients() {
  return (
    <div className="clients">
      <div className="testContainer">
        <div className="testCard">
          <div className="clientImg">
            <img src={client1} alt="Sarah Johnson" width={90} height={90}  />
          </div>

          <h2>Sarah Johnson</h2>
          <h4>UI/UX Designer</h4>

          <p>
            "Abdoullah did an amazing job turning my design into a clean and
            responsive website. The attention to detail was impressive."
          </p>
        </div>

        <div className="testCard">
          <div className="clientImg">
            <img src={client2} alt="Michael Anderson" width={90} height={90}  />
          </div>

          <h2>Michael Anderson</h2>
          <h4>Startup Founder</h4>

          <p>
            "Working with Abdoullah was a great experience. He delivered a
            modern website with excellent performance and design."
          </p>
        </div>

        <div className="testCard">
          <div className="clientImg">
            <img src={client3} alt="Emily Davis" width={90} height={90}  />
          </div>

          <h2>Emily Davis</h2>
          <h4>Marketing Specialist</h4>

          <p>
            "The website Abdoullah built helped improve our online presence. He
            understood our requirements and created exactly what we needed."
          </p>
        </div>

        <div className="testCard">
          <div className="clientImg">
            <img src={client4} alt="David Wilson" width={90} height={90}  />
          </div>

          <h2>David Wilson</h2>
          <h4>Software Engineer</h4>

          <p>
            "A talented Front-End Developer with strong problem-solving skills.
            His responsive designs are outstanding."
          </p>
        </div>
      </div>
    </div>
  );
}
