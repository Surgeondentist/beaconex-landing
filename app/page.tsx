import Hero from "@/components/Hero";
import Glance from "@/components/Glance";
import StartWays from "@/components/StartWays";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Why from "@/components/Why";
import Faq from "@/components/Faq";
import Pricing from "@/components/Pricing";
import Banner from "@/components/Banner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <div className="page">
      <SmoothScroll />
      <main id="contenido">
        <Hero />
        <Glance />
        <StartWays />
        <Work />
        <Process />
        <Why />
        <Pricing />
        <Faq />
        <Banner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
