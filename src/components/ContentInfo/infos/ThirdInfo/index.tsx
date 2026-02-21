import { assetsProject } from "../../../../utils/data";
import "./style.sass";

export default function ThirdInfo() {
  return (
    <article className="users-content">
      <div className="bg-section-top-2"></div>
      <div className="user-container">
        <article>
          <h1>Invoicing</h1>
          <p>
            We use AI tools to generate invoices and help you track payments
            easily.
          </p>
        </article>
        <figure>
          <img
            src={assetsProject.contentInfo.users.source}
            alt={assetsProject.contentInfo.users.alt}
          />
        </figure>
      </div>
      <div className="bg-section-bottom-2"></div>
    </article>
  );
}
