import React, { useRef } from "react";
import background from "../../assets/cattle.jpeg";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

const SECTION_HEIGHT = 1500;

const CinematicHero = () => {
  return (
    <>
      <div
        className={`bg-black relative`}
        style={{ height: `calc(${SECTION_HEIGHT}px + 100vh)` }}>
        <Image />
        <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-b from-zinc-950/0 to-zinc-950" />

        <div className="absolute top-10 justify-center flex w-screen text-slate-300">
          Scroll Down To Start
        </div>
      </div>
    </>
  );
};

const Image = () => {
  const { scrollY } = useScroll();

  const backgroundSize = useTransform(scrollY, [0, 1500], ["170%", "100%"]);

  const clip1 = useTransform(scrollY, [0, 1500], [25, 0]);
  const clip2 = useTransform(scrollY, [0, 1500], [75, 100]);

  const clipFrame = useMotionTemplate`polygon(${clip1}% ${clip1}%,${clip2}% ${clip1}%,${clip2}% ${clip2}%, ${clip1}% ${clip2}% )`;

  useMotionValueEvent(scrollY, "change", (latest) => {
    console.log(latest);
  });

  return (
    <motion.div
      className="bg-black h-screen w-full sticky top-0 bg-cover bg-center"
      style={{
        backgroundSize,
        clipPath: clipFrame,
        backgroundImage: `url(${background})`,
        backgroundRepeat: "no-repeat",
      }}></motion.div>
  );
};

export default CinematicHero;

// const heroRef = useRef();

//   const { scrollYProgress } = useScroll({
//     target: heroRef,
//     offset: ["start start", "end end"],
//   });

//   useMotionValueEvent(scrollYProgress, "change", (latest) => {
//     console.log(latest);
//   });

//   const imageScaleOnScroll = useTransform(
//     scrollYProgress,
//     [0, 1],
//     ["170%", "100%"]
//   );

//   const clip1 = useTransform(scrollYProgress, [0, 1], [40, 0]);
//   const clip2 = useTransform(scrollYProgress, [0, 1], [60, 100]);
//   const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%,${clip2}% ${clip1}%,${clip2}% ${clip2}%, ${clip1}% ${clip2}% )`;

//   return (
//     <>
//       <motion.div
//         ref={heroRef}
//         className="h-[300vh] relative w-full bg-orange-200">
//         {/* background */}
//         <motion.div
//           className="top-0 h-[100vh] sticky bg-cover bg-green-200"
//           style={{
//             backgroundImage: `url(${background})`,
//             backgroundPosition: "center",
//             scale: imageScaleOnScroll,
//             backgroundRepeat: "no-repeat",
//             clipPath,
//           }}></motion.div>
//       </motion.div>
//     </>
//   );
