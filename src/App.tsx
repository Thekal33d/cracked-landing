import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from "./pages/LandingPage";
import NeonSentinelPitchDeck from "./pages/NeonSentinelPitchDeck";
import EventPayments from "./pages/EventPayments";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Refunds from "./pages/Refunds";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/event-payments" element={<EventPayments />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refunds" element={<Refunds />} />
        <Route path="/neon-sentinel" element={<NeonSentinelPitchDeck />} />
      </Routes>
    </Router>
  );
};

export default App;
