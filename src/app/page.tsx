import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Services from "@/components/Services";
import Research from "@/components/Research";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Expertise />
        <Services />
        <Research />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
