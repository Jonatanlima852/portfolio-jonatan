"use client";

import { FloatingNav } from "@/components/ui/FloatingNavbar";
import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

import { navItems } from "@/data";

export default function Home() {
  return (
    <div className="font-sans relative bg-black-100 flex justify-center items-center flex-col mx-auto sm:px-10 px-5">
      <main className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <RecentProjects />
        <Experience />
        <Footer />
      </main>
    </div>
  );
}
