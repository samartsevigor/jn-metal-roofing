import { About } from "@/components/About";
import { ContactCTA } from "@/components/ContactCTA";
import { DemoBanner } from "@/components/DemoBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { Reasons } from "@/components/Reasons";
import { Reviews } from "@/components/Reviews";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <DemoBanner />
      <Header />
      <main>
        <Hero />
        <Reasons />
        <Services />
        <Portfolio />
        <ServiceArea />
        <WhyUs />
        <Reviews />
        <About />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
