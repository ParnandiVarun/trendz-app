import AnnouncementBar from "./components/layout/AnnouncementBar";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/layout/HeroSection";
import CategorySection from "./components/product/CategorySection";
import FooterBenefits from "./components/layout/FooterBenefits";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f2eb]">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <FooterBenefits />
      </main>
      <Footer />
    </div>
  );
}

export default App;
