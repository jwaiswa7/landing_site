import "./style.sass";

export default function Header() {
  return (
    <header>
      <figure>
        <span className="header__brand">Schedulze</span>
      </figure>
      <a
        href="https://app.schedulze.com"
        target="_blank"
        rel="noopener noreferrer"
        className="header__cta"
      >
        Try us
      </a>
    </header>
  );
}
