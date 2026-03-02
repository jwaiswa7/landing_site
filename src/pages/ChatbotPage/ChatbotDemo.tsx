import "./ChatbotDemo.sass";

export default function ChatbotDemo() {
  return (
    <section className="chatbot-demo">
      <h2>See It In Action</h2>
      <p className="chatbot-demo__intro">
        The chat widget on this page is live. Open it and ask about a trip—you'll see
        how we collect itinerary details and deliver them straight to your inbox.
      </p>
      <div className="chatbot-demo__box">
        <div className="chatbot-demo__placeholder">
          <p>Chat demo</p>
          <span>The live chat widget appears in the bottom-right corner of this page.</span>
          <span>Click it to try the experience.</span>
        </div>
      </div>
    </section>
  );
}
