import "./style.sass";

export default function IntroText() {
  return (
    <section className="intro-text">
      <h1>A better way to connect with your customers</h1>
      <article>
        <p>
          We help you connect with your customers by generating valuable
          insights into what they are looking for. Using our AI-powered tools,
          you understand your customers better and make informed decisions.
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
