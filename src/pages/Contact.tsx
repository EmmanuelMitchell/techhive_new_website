import { Helmet } from "react-helmet-async";
import ContactHero from "../components/sections/contact/ContactHero";
import ContactForm from "../components/sections/contact/ContactForm";
import ContactInfoCard from "../components/sections/contact/ContactInfoCard";
import ContactCtaBanner from "../components/sections/contact/ContactCtaBanner";
import Reveal from "../components/ui/Reveal";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Tech Hive Innovations</title>
        <meta
          name="description"
          content="Get in touch with Tech Hive Innovations. Reach out for expert ICT, telecom, and power solution advice in Sierra Leone."
        />
      </Helmet>
      <ContactHero />
      <section className="bg-surface-white pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <Reveal className="lg:col-span-2">
            <ContactForm />
          </Reveal>
          <Reveal delay={150}>
            <ContactInfoCard />
          </Reveal>
        </div>
      </section>
      <Reveal>
        <ContactCtaBanner />
      </Reveal>
    </>
  );
}
