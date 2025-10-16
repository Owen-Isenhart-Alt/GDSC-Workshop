// import dynamic from 'next/dynamic'

import NavBar from "../components/General/NavBar";
import Introduction from "../components/Home/Introduction";
import Experience from "../components/Home/Experience";
import HomeProjects from "../components/Home/HomeProjects";
// The better solution is to use dynamic imports for components that are not immediately visible in the viewport.
// This allows the main bundle to be smaller and load faster.
// const HomeNotes = dynamic(() => import("../components/Home/HomeNotes"));
// const HomeLens = dynamic(() => import('../components/Home/HomeLens'))
// const Footer = dynamic(() => import('../components/General/Footer'))
import HomeNotes from "../components/Home/HomeNotes";
import HomeLens from '../components/Home/HomeLens';
import Footer from '../components/General/Footer';
import { getNotes } from "../lib/notes";

interface Note {
  id: string;
  properties: {
    Title: { rich_text: [{ text: { content: string } }] };
    Author: { rich_text: [{ text: { content: string } }] };
    Date: { date: { start: string } };
    Tags: { multi_select: { name: string }[] };
    Slug: { rich_text: [{ text: { content: string } }] };
    ReadTime: { rich_text: [{ text: { content: string } }] };
  };
}


export default async function Home() {
  const notes: Note[] = await getNotes(3);

  return (
    <>
      <NavBar />
      <main className="relative flex-1 z-10">
        <Introduction />
        <Experience />
        <HomeProjects />
        <HomeNotes notes={notes} />
        <HomeLens />
      </main>
      <Footer />
    </>
  );
}