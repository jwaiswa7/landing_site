import Header from "../../components/Header";
import ChatbotHero from "./ChatbotHero";
import ChatbotFeatures from "./ChatbotFeatures";
import ChatbotMetrics from "./ChatbotMetrics";
import ChatbotDemo from "./ChatbotDemo";
import ChatbotCTA from "./ChatbotCTA";
import Footer from "../../components/Footer";
import ChatWidget from "../../components/ChatWidget";

export default function ChatbotPage() {
  return (
    <>
      <Header />
      <ChatbotHero />
      <ChatbotFeatures />
      <ChatbotMetrics />
      <ChatbotDemo />
      <ChatbotCTA />
      <div className="bg-section-footer"></div>
      <Footer />
      <ChatWidget />
    </>
  );
}
