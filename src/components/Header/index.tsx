import "./style.sass";

export default function Header() {
  return (
    <header>
      <figure>
        <h1>Scheduleze</h1>
      </figure>
      <a href="https://app.scheduleze.com" target="_blank" rel="noopener noreferrer" className="header__cta">
        Try us
      </a>
    </header>
  );
}
