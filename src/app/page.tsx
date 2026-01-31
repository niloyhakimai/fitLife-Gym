import { Navbar } from "@/components/Navbar";
import { GymHero } from "@/components/GymHero";
import { Programs } from "@/components/Programs";
import { Trainers } from "@/components/Trainers"; // New
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";     // New

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <GymHero />
      <Programs />
      <Trainers />
      <Pricing />
      <Footer />
    </main>
  );
}