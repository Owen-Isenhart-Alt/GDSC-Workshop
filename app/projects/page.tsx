// import dynamic from 'next/dynamic'

import NavBar from "../../components/General/NavBar";
import ProjectsIntro from "@/components/Projects/ProjectsIntro";
import OngoingProjects from "@/components/Projects/OngoingProject";
import PastProjects from "@/components/Projects/PastProject";
// The better solution is to use dynamic imports for components that are not immediately visible in the viewport.
// This allows the main bundle to be smaller and load faster.
// const Footer = dynamic(() => import("../../components/General/Footer"));
import Footer from "../../components/General/Footer";


export default function Projects() {
  return (
    <>
      <NavBar />
      <main>
        <ProjectsIntro />
        <OngoingProjects />
        <PastProjects />
      </main>
      <Footer />
    </>
  );
}