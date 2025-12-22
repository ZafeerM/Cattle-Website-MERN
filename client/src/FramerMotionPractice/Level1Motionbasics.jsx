import React from "react";
import { animate, motion, transform } from "framer-motion";

const Level1Motionbasics = () => {
  return (
    <>
      {/* 1- Convert a normal div into a motion.div that fades in on page load. */}
      <motion.div
        className="bg-red-600 w-32 h-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}></motion.div>

      {/* 2- Animate a heading so it slides up from y: 30 to y: 0 */}
      <motion.h1
        className="text-3xl font-bold"
        initial={{ y: 30 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, type: "spring" }}>
        This is a test
      </motion.h1>
    </>
  );
};

export default Level1Motionbasics;
