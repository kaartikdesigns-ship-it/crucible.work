import { Hero } from "../Hero";
import { Features } from "../Features";
import { HowItWorks } from "../HowItWorks";
import { CommunityHighlights } from "../CommunityHighlights";
import { CTA } from "../CTA";
import { PageType } from "../Router";

interface HomePageProps {
  onNavigate?: (page: PageType, projectId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <section id="features">
        <Features />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <section id="community">
        <CommunityHighlights />
      </section>
      <CTA />
    </>
  );
}