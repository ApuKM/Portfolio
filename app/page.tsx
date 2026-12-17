import About from "@/components/About";
import Contact from "@/components/Contacts";
import Education from "@/components/Education";
import FeaturedProjectsContainer from "@/components/FeaturedContainer";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import { getFeaturedProjects } from "@/lib/project-data";
import { Suspense } from "react";

const Home = () => {
  const rawProjects =  getFeaturedProjects();

  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Education />
      <Suspense fallback={"Loading"}></Suspense>
      <FeaturedProjectsContainer rawProjectsPromise={rawProjects} />
      <Contact />
    </div>
  );
};

export default Home;
