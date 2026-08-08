import { Helmet } from "react-helmet-async";
import HeroSection from "../components/sections/home/HeroSection";
import StatsBar from "../components/sections/home/StatsBar";
import ServicesOverview from "../components/sections/home/ServicesOverview";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Tech Hive Innovations | Empowering Africa's Digital Future</title>
        <meta
          name="description"
          content="Tech Hive Innovations delivers ICT, telecom infrastructure, and sustainable power solutions across Sierra Leone."
        />
      </Helmet>
      <div className="th-first-screen flex flex-col">
        <HeroSection className="flex-1" />
        <StatsBar className="shrink-0" />
      </div>
      <ServicesOverview />
    </>
  );
}
