import React from "react";
import bgimg from "../../assets/cattle2.png";
import layerbg from "../../assets/cattlelayer.png";

const MainHero = () => {
  return (
    <>
      <div className="h-screen w-full relative bg-amber-200 flex justify-center items-center">
        <div
          className="absolute z-0 inset-0"
          style={{
            backgroundImage: `url(${bgimg})`,
            backgroundSize: "cover",
          }}></div>

        <h1 className="z-20 text-6xl font-bold absolute top-44">Rao Cattles</h1>

        <div
          className="absolute z-10 inset-0"
          style={{
            backgroundImage: `url(${layerbg})`,
            backgroundSize: "cover",
          }}>
          bgimg
        </div>
      </div>
    </>
  );
};

export default MainHero;
