import styles from "@/components/championeffect/Champion.module.css";
import { Header } from "@/components/championeffect/Header";
import { HeroSection } from "@/components/championeffect/sections/HeroSection";
import { CoachingSection } from "@/components/championeffect/sections/CoachingSection";
import { UseCasesSection } from "@/components/championeffect/sections/UseCasesSection";
import { StrategySection } from "@/components/championeffect/sections/StrategySection";
import { RecognitionSection } from "@/components/championeffect/sections/RecognitionSection";
import { FoundersSection } from "@/components/championeffect/sections/FoundersSection";
import { Footer } from "@/components/championeffect/Footer";
import { RevealController } from "@/components/championeffect/motion/RevealController";
export default function Page() {
  return (
    <div className={`ce-page ${styles.page}`}>
      <Header />
      <main id="main">
        <HeroSection />
        <CoachingSection />
        <UseCasesSection />
        <StrategySection />
        <RecognitionSection />
        <FoundersSection />
      </main>
      <Footer />
      <RevealController />
    </div>
  );
}
