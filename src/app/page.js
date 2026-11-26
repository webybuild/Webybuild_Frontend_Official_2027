import HeroSection from "@/components/home/HeroSection";
import ResultsSection from "@/components/home/ResultsSection";
import SolutionsSection from "@/components/home/SolutionsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050A18] text-white">
      <HeroSection />
      <ResultsSection />
      <SolutionsSection />
    </main>
  );
}
