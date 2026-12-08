import type { ReactNode } from "react";
import Header from "../components/sections/Header";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Services from "../components/sections/Services";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Testimonials from "../components/sections/Testimonials";
import Gallery from "../components/sections/Gallery";
import CtaBanner from "../components/sections/CtaBanner";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";
import BackToTop from "../components/ui/BackToTop";
import { common, pages, sections } from "../components/types";

const sectionMap: Record<string, ReactNode> = {
  Hero: <Hero data={sections.hero} />,
  About: <About data={sections.about} />,
  Services: <Services data={sections.services} />,
  WhyChooseUs: <WhyChooseUs data={sections.why} />,
  Testimonials: <Testimonials data={sections.testimonials} />,
  Gallery: <Gallery data={sections.gallery} />,
  CtaBanner: <CtaBanner data={sections.cta_banner} />,
  Contact: <Contact data={sections.contact} />,
};

export const metadata = {
  title: pages.home.metadata.title,
  description: pages.home.metadata.description,
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1f3a]">
      <Header data={common.Header} />
      <main className="flex-1">
        {pages.home.components.map((block) => (
          <div key={block.key}>{sectionMap[block.component]}</div>
        ))}
      </main>
      <Footer data={common.Footer} menuLinks={common.Header.links} />
      <BackToTop data={common.BackToTop} />
    </div>
  );
}
