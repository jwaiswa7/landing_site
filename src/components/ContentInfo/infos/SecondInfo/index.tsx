import { assetsProject } from "../../../../utils/data";
import "./style.sass";

export default function SecondInfo() {
  return (
    <article className="flowing-content">
      <figure>
        <img
          src={assetsProject.contentInfo.flowing.source}
          alt={assetsProject.contentInfo.flowing.alt}
        />
      </figure>
      <article>
        <h1>Intuitive dashboard</h1>
        <p>
          An intuitive dashboard that presents clear, real-time metrics to help
          you understand your company’s performance and uncover opportunities
          for improvement.
        </p>
      </article>
    </article>
  );
}
