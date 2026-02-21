import { assetsProject } from "../../../../utils/data";
import "./style.sass";

export default function FirstInfo() {
  return (
    <article className="grow-content">
      <div className="bg-section-top"></div>
      <div className="grow-container">
        <article>
          <h2>WhatsApp integration</h2>
          <p>
            We provide seamless WhatsApp integration, enabling you to connect
            with customers on their preferred messaging platform and boost
            engagement and response rates.
          </p>
        </article>
        <figure>
          <img
            src={assetsProject.contentInfo.grow.source}
            alt={assetsProject.contentInfo.grow.alt}
          />
        </figure>
      </div>
      <div className="bg-section-bottom"></div>
    </article>
  );
}
