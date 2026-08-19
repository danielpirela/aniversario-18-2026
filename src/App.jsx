import { useState } from "react";
import Intro from "./components/Intro";
import Loading from "./components/Loading";
import ScrollProgress from "./components/ScrollProgress";
import BrickRain from "./components/BrickRain";
import Hero from "./components/Hero";
import Counter from "./components/Counter";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import Finale from "./components/Finale";

export default function App() {
  // secuencia: intro (Marvel) -> loading (Spider-Man) -> página
  const [phase, setPhase] = useState("intro");

  return (
    <>
      {phase !== "done" && (
        <Loading start={phase === "loading"} onDone={() => setPhase("done")} />
      )}
      {phase === "intro" && <Intro onDone={() => setPhase("loading")} />}

      <ScrollProgress />
      <BrickRain count={7} />
      <main>
        <Hero />
        <Counter />
        <Story />
        <Gallery />
        <Letter />
        <Finale />
      </main>
    </>
  );
}
