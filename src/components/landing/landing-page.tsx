import { BugShowcase } from "./bug-showcase";
import { FAQSection } from "./faq-section";
import { FeaturesGrid } from "./features-grid";
import { FinalCTA } from "./final-cta";
import { HeroSection } from "./hero-section";
import { HowItWorks } from "./how-it-works";
import { Navbar } from "./navbar";
import { PricingSection } from "./pricing-section";
import { ProblemSection } from "./problem-section";
import { ProductDashboardSection } from "./product-dashboard-section";
import { RepoChatSection } from "./repo-chat-section";
import { Testimonials } from "./testimonials";
import { TrustedBy } from "./trusted-by";

export function LandingPage() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <TrustedBy />
      <ProblemSection />
      <BugShowcase />
      <HowItWorks />
      <ProductDashboardSection />
      <RepoChatSection />
      <FeaturesGrid />
      <PricingSection />
      <Testimonials />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
