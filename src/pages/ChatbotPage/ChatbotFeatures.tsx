import "./ChatbotFeatures.sass";
import chatbotIllustration from "/images/illustration-chatbot.svg";

export default function ChatbotFeatures() {
  return (
    <article className="chatbot-features">
      <div className="bg-section-top"></div>
      <div className="chatbot-features__container">
        <article>
          <h2>Hosted on Your Website</h2>
          <p>
            The chatbot lives entirely on your site. Visitors never leave your domain.
            Add a simple JavaScript snippet to any page, and your bot goes live instantly.
          </p>
          <h2 className="chatbot-features__sub">One Script, Instant Setup</h2>
          <p>
            Copy one line of code. Paste it into your website. That's it. No complex
            integrations or lengthy onboarding—your AI assistant is ready in minutes.
          </p>
          <h2 className="chatbot-features__sub">Smart Collection & Delivery</h2>
          <p>
            The bot asks relevant questions about itineraries, preferences, and experiences.
            Once details are collected, everything is emailed straight to you.
          </p>
        </article>
        <figure>
          <img src={chatbotIllustration} alt="AI chatbot conversation interface" />
        </figure>
      </div>
      <div className="bg-section-bottom"></div>
    </article>
  );
}
