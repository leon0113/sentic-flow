import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import OurWorks from "./pages/OurWorks";
import AIAutomations from "./pages/AIAutomations";
import CustomizedChatbot from "./pages/CustomizedChatbot";

function App() {
  return (
    <Router>
      {/* Navbar lives OUTSIDE the overflow wrapper so fixed positioning is never broken */}
      <Navbar />
      <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500/30 overflow-x-clip">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-works" element={<OurWorks />} />
          <Route path="/ai-automations" element={<AIAutomations />} />
          <Route path="/customized-chatbot" element={<CustomizedChatbot />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
