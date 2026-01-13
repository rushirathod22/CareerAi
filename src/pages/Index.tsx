import { PageLayout } from "@/components/layout/PageLayout";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { HowItWorks } from "@/components/landing/HowItWorks";

const Index = () => {
  return (
    <PageLayout>
      <HeroSection />
      <ProblemSolution />
      <HowItWorks />
    </PageLayout>
  );
};

export default Index;
