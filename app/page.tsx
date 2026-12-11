import { Navbar } from "@/components/navbar";
import { CtaBand, Footer } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Ordering } from "@/components/sections/ordering";
import { Pantry } from "@/components/sections/pantry";
import { Stays } from "@/components/sections/stays";
import { WeeklyCrops } from "@/components/sections/weekly-crops";
import { Welcome } from "@/components/sections/welcome";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Welcome />
        <div id="products">
          <WeeklyCrops />
          <Pantry />
        </div>
        <Ordering />
        <Stays />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
