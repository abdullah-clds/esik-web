import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroThreshold from "@/components/sections/HeroThreshold";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import SelectedWork from "@/components/sections/SelectedWork";
import WhyEsik from "@/components/sections/WhyEsik";
import Process from "@/components/sections/Process";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header variant="dark" />
      <main>
        <HeroThreshold />
        <Manifesto />
        <Services />
        <SelectedWork />
        <WhyEsik />
        <Process />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
