import { Link } from "react-router-dom";
import "./style.sass";

export default function Header() {
  return (
    <header>
      <figure>
        <Link to="/" className="header__brand">
          Schedulze
        </Link>
      </figure>
      <nav className="header__nav">
        <Link to="/chatbot" className="header__link">
          Chatbot
        </Link>
        <Link to="/pricing" className="header__link">
          Pricing
        </Link>
        <a
          href="https://app.schedulze.com"
          target="_blank"
          rel="noopener noreferrer"
          className="header__cta"
        >
          Try us
        </a>
      </nav>
    </header>
  );
}
