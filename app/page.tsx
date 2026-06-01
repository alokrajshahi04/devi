import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { Hero } from "@/components/landing/hero";
import { FollowStrip } from "@/components/landing/follow-strip";
import { Problem } from "@/components/landing/problem";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Checkins } from "@/components/landing/checkins";
import { VoiceMoment } from "@/components/landing/voice-moment";
import { PlaygroundCta } from "@/components/landing/playground-cta";
import { OpenSource } from "@/components/landing/open-source";
import { Faq } from "@/components/landing/faq";
import { Waitlist } from "@/components/landing/waitlist";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden">
        <Hero />
        <FollowStrip />
        <Problem />
        <HowItWorks />
        <Checkins />
        <VoiceMoment />
        <PlaygroundCta />
        <OpenSource />
        <Faq />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  );
}
