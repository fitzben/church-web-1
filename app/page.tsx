import Preloader from "@/components/Preloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroOne from "@/components/HeroOne";
import Fellowship from "@/components/Fellowship";
import AboutOne from "@/components/AboutOne";
import RecentSermonsOne from "@/components/RecentSermonsOne";
import DigitalMinistry from "@/components/DigitalMinistry";
import LiveStream from "@/components/LiveStream";
import EventsCarousel from "@/components/EventsCarousel";
import DonationSection from "@/components/DonationSection";
import BlogSection from "@/components/BlogSection";
import Sponsors from "@/components/Sponsors";
import Scripts from "@/components/Scripts";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <HeroOne />
        <Fellowship />
        <AboutOne />
        <RecentSermonsOne />
        <DigitalMinistry />
        <LiveStream />
        <EventsCarousel />
        <DonationSection />
        <BlogSection />
        <Sponsors />
      </main>
      <Footer />
      <Scripts />
    </>
  );
}
