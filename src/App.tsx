import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ChatbotPage from "./pages/ChatbotPage";
import TermsAndConditions from "./pages/TermsAndConditions";
import Pricing from "./pages/Pricing";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/chatbot" element={<ChatbotPage />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route
        path="/terms-and-conditions"
        element={<TermsAndConditions />}
      />
    </Routes>
  );
}

export default App;
