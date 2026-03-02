import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ChatbotPage from "./pages/ChatbotPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/chatbot" element={<ChatbotPage />} />
    </Routes>
  );
}

export default App;
