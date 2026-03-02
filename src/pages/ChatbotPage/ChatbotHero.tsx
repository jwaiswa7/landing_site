import "./ChatbotHero.sass";

export default function ChatbotHero() {
  return (
    <section className="chatbot-hero">
      <h1>AI Chatbot for Your Website</h1>
      <article>
        <p>
          Collect itinerary details and customer experiences directly on your site.
          Our AI-powered chatbot engages visitors, gathers the information you need,
          and emails you everything once the conversation is complete.
        </p>
      </article>
      <a
        href="https://app.schedulze.com"
        target="_blank"
        rel="noopener noreferrer"
        className="chatbot-hero__cta"
      >
        Get Started Free
      </a>
    </section>
  );
}
