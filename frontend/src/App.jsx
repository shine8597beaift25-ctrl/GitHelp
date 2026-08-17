import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "sonner";
import Navbar from "@/components/Navbar";
import Home from "@/pages/Home";
import CommandExplorer from "@/pages/CommandExplorer";
import Chatbot from "@/pages/Chatbot";
import ErrorFinder from "@/pages/ErrorFinder";
import CheatSheet from "@/pages/CheatSheet";
import NotFound from "@/pages/NotFound";
import { GitBranch } from "lucide-react";

const Page = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route path="/commands" element={<Page><CommandExplorer /></Page>} />
        <Route path="/errors" element={<Page><ErrorFinder /></Page>} />
        <Route path="/chatbot" element={<Page><Chatbot /></Page>} />
        <Route path="/cheatsheet" element={<Page><CheatSheet /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <AnimatedRoutes />
        <footer className="footer container no-print" data-testid="footer">
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <GitBranch size={16} /> GitHelp — Git, made simpler.
          </span>
          <span>Front End Engineering-II · Local data build</span>
        </footer>
        <Toaster
          position="bottom-right"
          theme="light"
          richColors
          closeButton
          toastOptions={{
            style: {
              fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif",
              borderRadius: "12px",
            },
          }}
        />
      </BrowserRouter>
    </div>
  );
}

export default App;
