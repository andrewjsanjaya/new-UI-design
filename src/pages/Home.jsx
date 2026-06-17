import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import QuickAccess from "../components/QuickAccess";
import InfoSection from "../components/InfoSection";
import NewsSection from "../components/NewsSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuickAccess />
      <InfoSection />
      <NewsSection />
      <Footer />
    </>
  );
}
