import Header from "./components/header/Header"
import Hero from "./components/hero/Hero"
import QuickActions from "./components/QuickAction/QuickActions"
import CardsSection from "./components/Cards/CardsSection"
import LoansSection from "./components/Loans/LoansSection"
import CurrencySection from "./components/currency/CurrencySection"
import AppPromo from "./components/Promo/AppPromo"
import Footer from "./components/footer/Footer"
import News from "./components/LastNews/LastNews"
export default function App() {
  return (
    <div>
      <Header />
      <Hero />
      <QuickActions />
      <CardsSection />
      <AppPromo />
      <CurrencySection />
      <LoansSection />
      <News />
      <Footer />
    </div>
  )
}