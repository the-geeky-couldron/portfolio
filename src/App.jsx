import { useRef } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Featured from "./components/Featured.jsx";
import ProjectIndex from "./components/ProjectIndex.jsx";
import Experience from "./components/Experience.jsx";
import Questions from "./components/Questions.jsx";
import Credentials from "./components/Credentials.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import ResumeDialog from "./components/ResumeDialog.jsx";

export default function App() {
  const resumeDialog = useRef(null);
  const openResume = () => resumeDialog.current?.showModal();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header onResume={openResume} />
      <main id="main" tabIndex={-1}>
        <Hero onResume={openResume} />
        <Featured />
        <ProjectIndex />
        <Experience />
        <Questions />
        <Credentials />
        <Testimonials />
      </main>
      <Contact onResume={openResume} />
      <ResumeDialog ref={resumeDialog} />
    </>
  );
}
