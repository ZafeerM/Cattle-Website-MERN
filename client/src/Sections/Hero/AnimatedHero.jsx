import React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

// Pictures Import
import bgimg from "../../assets/cattle2.png";
import layerbg from "../../assets/cattlelayer.png";
import { useRef } from "react";

const AnimatedHero = () => {
  const heroref = useRef();

  const { scrollYProgress } = useScroll({
    target: heroref,
    offset: ["start start", "end start"],
  });

  const backheroY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const frontheadingY = useTransform(scrollYProgress, [0, 1], ["0%", "300%"]);

  useMotionValueEvent(backheroY, "change", (latest) => {
    console.log(latest);
  });

  return (
    <div
      className="h-screen w-full relative bg-amber-200 flex justify-center items-center overflow-hidden"
      ref={heroref}>
      {/* layer 1 - back */}
      <motion.div
        className="absolute z-0 inset-0"
        style={{
          backgroundImage: `url(${bgimg})`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
          y: backheroY,
        }}></motion.div>

      {/* <div className="absolute inset-0 bg-black/20 z-10"></div> */}

      <motion.h1
        className="z-5 text-8xl font-bold relative uppercase -top-28"
        style={{ y: frontheadingY }}>
        Rao Cattles
      </motion.h1>

      {/* layer 2 - front */}
      <motion.div
        className="absolute z-10 inset-0"
        style={{
          backgroundImage: `url(${layerbg})`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
        }}></motion.div>
    </div>
  );
};

export default AnimatedHero;
