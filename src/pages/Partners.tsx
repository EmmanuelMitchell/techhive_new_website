import { Helmet } from "react-helmet-async";
import PartnersHero from "../components/sections/partners/PartnersHero";
import PartnersGrid from "../components/sections/partners/PartnersGrid";
import { partners } from "../data/partners";

export default function Partners() {
  return (
    <>
      <Helmet>
        <title>Partners | Tech Hive Innovations</title>
        <meta
          name="description"
          content="Meet the technology, telecom, and energy partners Tech Hive Innovations collaborates with across Sierra Leone and beyond."
        />
      </Helmet>
      <PartnersHero />
      <PartnersGrid partners={partners} />
    </>
  );
}
