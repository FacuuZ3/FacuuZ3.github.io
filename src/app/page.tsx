import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { Cta, Footer, Testimonials } from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Services />
      <Projects />
      <Stack />
      <Testimonials />
      <Cta />
      <Footer />
    </>
  );
}
