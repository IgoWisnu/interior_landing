import fs from "fs";
import path from "path";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { TopProjects } from "@/components/TopProjects";
import { Services } from "@/components/Services";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

// Ensure the page gets fresh data
export const dynamic = "force-dynamic";

export default async function Home() {
  const dataFilePath = path.join(process.cwd(), "src", "data", "portfolio.json");
  let portfolioData: any[] = [];
  try {
    const fileContents = fs.readFileSync(dataFilePath, "utf8");
    portfolioData = JSON.parse(fileContents);
  } catch (e) {
    console.error("Failed to load portfolio data", e);
  }

  const topProjectsData = portfolioData.filter((p: any) => p.featured);

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col pt-[88px] md:pt-[104px]">
      <Navbar />

      <Hero />
      <About />
      <TopProjects projects={topProjectsData} />
      <Services />
      <PortfolioGrid projects={portfolioData} />
      <CtaSection />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
