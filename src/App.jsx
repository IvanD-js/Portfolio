import { useEffect, useState } from "react";
import translations from "./i18n/translations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Timeline from "./components/Timeline";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [language, setLanguage] = useState("es");
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t.meta.ogDescription);
  }, [language, t]);

  return (
    <>
      <Navbar t={t.navbar} language={language} setLanguage={setLanguage} />
      <Hero t={t.hero} />
      <About t={t.about} />
      <Experience t={t.experience} />
      <Timeline t={t.timeline} />
      <TechStack t={t.techStack} />
      <Projects t={t.projects} />
      <Contact t={t.contact} />
      <Footer t={t.footer} />
    </>
  );
}

export default App;