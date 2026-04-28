import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutUs } from "@/components/sections/AboutUs";
import { CoreValues } from "@/components/sections/CoreValues";
import { Services } from "@/components/sections/Services";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Media } from "@/components/sections/Media";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <CoreValues />
        <Services />
        <FeaturedProjects />
        <Media />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
