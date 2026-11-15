import { Intro } from "@/components/intro";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { TeamRect } from "@/components/team-rect";
import { LinkCards } from "@/components/link-cards";
import { Showreel } from "@/components/showreel";
import { WhatIs } from "@/components/what-is";
import { GetStarted } from "@/components/get-started";
import { Stats } from "@/components/stats";
import { StartHere } from "@/components/start-here";
import { Stack } from "@/components/sections";
import { FocusAreas } from "@/components/focus-areas";
import { Philosophy, OpenSource } from "@/components/closing";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <Intro />
      <SiteHeader />
      <main className="pt-20">
        <Hero />
        <TeamRect />
        <LinkCards />
        <Showreel />
        <WhatIs />
        <GetStarted />
        <Stats />
        <StartHere />
        <FocusAreas />
        <Philosophy />
        <Stack />
        <OpenSource />
      </main>
      <SiteFooter />
    </>
  );
}