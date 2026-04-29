import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import SideNav from "./components/layout/SideNav";
import Footer from "./components/layout/Footer";

// Phase 1 Sections
import Hero from "./components/sections/Hero";
import WhyDubaiMall from "./components/sections/WhyDubaiMall";
import Retail from "./components/sections/Retail";
import Luxury from "./components/sections/Luxury";
import DiningLifestyle from "./components/sections/DiningLifestyle";
import Attractions from "./components/sections/Attractions";
import EventsPlatform from "./components/sections/EventsPlatform";

// Phase 2 Modules
import EventsModule from "./components/modules/EventsModule";
import SponsorshipModule from "./components/modules/SponsorshipModule";
import LeasingModule from "./components/modules/LeasingModule";
import VenueModule from "./components/modules/VenueModule";

// Main deck page (all Phase 1 sections in one scroll)
function DeckPage() {
  return (
    <main>
      <Hero />
      <WhyDubaiMall />
      <Retail />
      <Luxury />
      <DiningLifestyle />
      <Attractions />
      <EventsPlatform />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <SideNav />
      <Routes>
        <Route path="/" element={<DeckPage />} />
        <Route path="/events" element={<EventsModule />} />
        <Route path="/sponsorship" element={<SponsorshipModule />} />
        <Route path="/leasing" element={<LeasingModule />} />
        <Route path="/venues" element={<VenueModule />} />
      </Routes>
    </BrowserRouter>
  );
}
