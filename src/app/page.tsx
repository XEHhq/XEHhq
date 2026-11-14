import { Intro } from "@/components/intro";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { DevdotsSection } from "@/components/devdots";
import { About, Stack } from "@/components/sections";
import { FocusAreas } from "@/components/focus-areas";
import { Philosophy, OpenSource, Closing } from "@/components/closing";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <Intro />
      <SiteHeader />
      <main>
        <Hero />
        <DevdotsSection />
        <About />
        <FocusAreas />
        <Philosophy />
        <Stack />
        <OpenSource />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
