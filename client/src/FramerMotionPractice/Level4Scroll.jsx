import React, { useEffect, useEffectEvent, useRef, useState } from "react";
import pic1 from "../assets/sampleimg.jpg";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

const Level4Scroll = () => {
  const ref = useRef();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    console.log(latest);
  });

  const opacityValue = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <>
      <div className="h-[300vh] justify-center flex items-center">
        <motion.div>
          <motion.img src={pic1} ref={ref} style={{ opacity: opacityValue }} />
        </motion.div>
      </div>
    </>
  );
};

export default Level4Scroll;
