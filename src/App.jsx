import { useEffect, useRef } from "react";
import { startField } from "./lib/field.js";
import { usePath } from "./lib/router.jsx";
import { usePointerEffects } from "./lib/effects.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Chat from "./components/Chat.jsx";
import Home from "./pages/Home.jsx";
import Work from "./pages/Work.jsx";
import About from "./pages/About.jsx";
import Playground from "./pages/Playground.jsx";
import Product from "./pages/Product.jsx";
import Case from "./pages/Case.jsx";
import { cases } from "./data/cases.js";
import Explore from "./pages/Explore.jsx";
import { explore } from "./data/explore.js";
import NotFound from "./pages/NotFound.jsx";

const pages = {
  "/": <Home />,
  "/work/": <Work />,
  "/about/": <About />,
  "/playground/": <Playground />,
  "/waypoint/": <Product id="waypoint" />,
  "/stow/": <Product id="stow" />,
  "/signalbound/": <Product id="signalbound" />,
  "/wallmuse/": <Product id="wallmuse" />,
  ...Object.fromEntries(cases.map((c) => [`/work/${c.id}/`, <Case id={c.id} />])),
  ...Object.fromEntries(Object.keys(explore).map((id) => [`/work/${id}/`, <Explore id={id} />])),
};

export default function App() {
  const path = usePath();
  const field = useRef(null);
  const page = useRef(null);
  useEffect(() => startField(field.current), []);
  usePointerEffects();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <canvas ref={field} className="field" aria-hidden="true" />
      <Header />
      <main id="main" tabIndex={-1} ref={page} key={path}>
        {pages[path] ?? <NotFound />}
      </main>
      <Footer />
      <Chat />
    </>
  );
}
