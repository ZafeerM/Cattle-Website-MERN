import React from "react";
import MainAboutus from "./Sections/Aboutus/MainAboutus";

// Different Hero Ideas
import MainHero from "./Sections/Hero/MainHero";
import AnimatedHero from "./Sections/Hero/AnimatedHero";
import CinematicHero from "./Sections/Hero/CinematicHero";

const App = () => {
  return (
    <>
      <div className="bg-slate-400">
        {/* <MainHero /> */}
        {/* <AnimatedHero /> */}
        <CinematicHero />
        <MainAboutus />
      </div>
    </>
  );
};

export default App;
