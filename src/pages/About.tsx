import { Helmet } from "react-helmet-async";
import AboutHero from "../components/sections/about/AboutHero";
import AboutPreview from "../components/sections/home/AboutPreview";
import MissionVisionGoals from "../components/sections/home/MissionVisionGoals";
import WhyChooseUs from "../components/sections/home/WhyChooseUs";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Tech Hive Innovations</title>
        <meta
          name="description"
          content="Tech Hive Innovations is a technology-driven company delivering innovative ICT, telecommunications, and sustainable power solutions across Sierra Leone."
        />
      </Helmet>
      <AboutHero />
      <AboutPreview />
      <MissionVisionGoals />
      <WhyChooseUs />
    </>
  );
}
