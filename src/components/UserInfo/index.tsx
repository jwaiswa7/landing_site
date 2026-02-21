import "./style.sass";
import { assetsProject } from "../../utils/data";

export default function UserInfo() {
  return (
    <section className="user-info">
      <article className="user">
        <img
          src={assetsProject.userInfo.communities.source}
          alt={assetsProject.userInfo.communities.alt}
        />
        <h1>100+</h1>
        <p>Happy Customers</p>
      </article>
      <article className="message">
        <img
          src={assetsProject.userInfo.messages.source}
          alt={assetsProject.userInfo.messages.alt}
        />
        <h1>1K+</h1>
        <p>Connections</p>
      </article>
    </section>
  );
}
