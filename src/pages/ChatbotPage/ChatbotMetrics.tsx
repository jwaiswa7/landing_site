import "./ChatbotMetrics.sass";

const metrics = [
  {
    value: "82%",
    label: "Prefer chatbots over waiting for a human agent",
  },
  {
    value: "1.4B",
    label: "People use chatbots worldwide",
  },
  {
    value: "24/7",
    label: "Availability—responds to visitors anytime",
  },
];

export default function ChatbotMetrics() {
  return (
    <section className="chatbot-metrics">
      <div className="bg-section-top chatbot-metrics__curve"></div>
      <div className="chatbot-metrics__content">
        <h2>Why Chat Bots Matter</h2>
        <p className="chatbot-metrics__intro">
          Web visitors expect instant answers. A chatbot helps you capture leads and
          qualify customers while you focus on running your business.
        </p>
        <div className="chatbot-metrics__grid">
          {metrics.map((m) => (
            <article key={m.value} className="chatbot-metrics__card">
              <h3>{m.value}</h3>
              <p>{m.label}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="bg-section-bottom chatbot-metrics__curve"></div>
    </section>
  );
}
