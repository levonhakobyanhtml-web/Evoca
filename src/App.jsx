import { Routes, Route } from "react-router-dom";


import MainHeader from "./components/header/Header";
import Hero from "./components/hero/hero";
import QuickActions from "./components/QuickAction/QuickActions";
import CardsSection from "./components/Cards/CardsSection";
import LoansSection from "./components/Loans/LoansSection";
import CurrencySection from "./components/currency/CurrencySection";
import AppPromo from "./components/Promo/AppPromo";
import MainFooter from "./components/footer/Footer";
import News from "./components/LastNews/LastNews";

import AboutHeader from "./Component/Header/Header";
import AboutImg from "./Component/Nkar/img";
import AboutFooter from "./Component/Footer/Footer";

function HomePage() {
  return (
    <>
      <MainHeader />
      <Hero />
      <QuickActions />
      <CardsSection />
      <AppPromo />
      <CurrencySection />
      <LoansSection />
      <News />
      <MainFooter />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <AboutHeader />
      <AboutImg />
      <AboutFooter />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}