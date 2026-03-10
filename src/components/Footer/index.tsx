import { useState, ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";
import "./style.sass";
import { assetsProject } from "../../utils/data";
import { IconContext } from "react-icons";
import { MdFacebook } from "react-icons/md";
import { AiFillTwitterCircle, AiFillInstagram } from "react-icons/ai";

export default function Footer() {
  let emailValidation = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  const [email, setEmail] = useState("");
  const [state, setState] = useState("");
  function handleEmail(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (emailValidation.test(email)) {
      setState("success");
    } else {
      setState("error");
    }
  }

  return (
    <IconContext.Provider value={{ color: "#fff", size: "3em" }}>
      <footer>
        <section className="footer-container">
          <h2>Schedulze</h2>
          <p>
            Schedulze helps tour operators and property managers in Uganda,
            Kenya, Rwanda and Tanzania connect with customers and grow their
            business. Get valuable insights, WhatsApp integration, and
            AI-powered tools to understand your customers and make informed
            decisions.
          </p>
          <article className="phone-container">
            <img
              src={assetsProject.footer.phone.source}
              alt={assetsProject.footer.phone.alt}
            />
            <p> +256 771 806 549</p>
          </article>
          <article className="email-container">
            <img
              src={assetsProject.footer.emailIcon.source}
              alt={assetsProject.footer.emailIcon.alt}
            />
            <p>
              <a href="mailto:joshua.waiswa@schedulze.com">
                joshua.waiswa@schedulze.com
              </a>
            </p>
          </article>
          <ul className="social-links">
            <li>
              <MdFacebook />
            </li>
            <li>
              <AiFillInstagram />
            </li>
            <li>
              <AiFillTwitterCircle />
            </li>
          </ul>
          <nav className="footer-legal" aria-label="Legal">
            <Link to="/pricing">Pricing</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </nav>
        </section>
        <section className="form-footer">
          <h2>Newsletter</h2>
          <p>
            To recieve tips on how to grow your community, sign up to our weekly
            newsletter. We’ll never send you spam or pass on your email address
          </p>
          <form onSubmit={handleSubmit}>
            <input
              placeholder="Email Address"
              value={email}
              type="text"
              onChange={handleEmail}
            />
            <button>Subscribe</button>
            <div className="state-container">
              {state === "success" && (
                <p className="success-state">
                  Email sign up has been successful
                </p>
              )}
              {state === "error" && (
                <p className="error-state">
                  Please provide a valid email address!
                </p>
              )}
            </div>
          </form>
        </section>
      </footer>
    </IconContext.Provider>
  );
}
