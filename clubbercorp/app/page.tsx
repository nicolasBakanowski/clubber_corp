"use client";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturesSection } from "./components/FeaturesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <FeaturesSection />
    </main>
  );
}
