import Header from "../components/Header";
import IntroText from "../components/IntroText";
import Illustration from "../components/Illustration";
import UserInfo from "../components/UserInfo";
import ContentInfo from "../components/ContentInfo";
import SignUp from "../components/SignUp";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

export default function LandingPage() {
  return (
    <>
      <Header />
      <IntroText />
      <Illustration />
      <UserInfo />
      <ContentInfo />
      <SignUp />
      <div className="bg-section-footer"></div>
      <Footer />
      <ChatWidget />
    </>
  );
}
