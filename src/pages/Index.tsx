import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PhotoGallery from "@/components/PhotoGallery";
import PizzaRecommender from "@/components/PizzaRecommender";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SizesSection, CalzoneSection, LoyaltySection, StorySection } from "@/components/HomeDetails";

const Index = () => {
  return (
    <div className="min-h-screen bg-background pr-16 md:pr-24">
      <Navbar />
      <HeroSection />
      <PhotoGallery />
      <SizesSection />
      <CalzoneSection />
      <LoyaltySection />
      <PizzaRecommender />
      <StorySection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
