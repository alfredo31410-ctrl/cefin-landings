import { HeroSection } from "./components/hero";
import { ClientQuestionSection, DecisionSection, FinalCtaSection, InstructorSection } from "./components/sections";
import styles from "./rmf.module.css";
import { CampaignTracking } from "./tracking";

export function RmfLanding() {
  return <main className={styles.page}><CampaignTracking /><HeroSection /><DecisionSection /><ClientQuestionSection /><InstructorSection /><FinalCtaSection /></main>;
}
