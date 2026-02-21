import "./style.sass";

export default function IntroText() {
  return (
    <section className="intro-text">
      <h1>A better way to connect with your customers</h1>
      <article>
        <p>
          We help tour operators, property managers and tourism businesses in Uganda, Kenya, Rwanda and Tanzania connect with customers. Get valuable insights with our AI-powered tools, understand your audience better and make informed decisions.
        </p>
      </article>
      <a
        href="https://app.schedulze.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="intro-text__cta"
      >
        Get Started For Free
      </a>
    </section>
  );
}
