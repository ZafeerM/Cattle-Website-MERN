import React from "react";
import { motion } from "framer-motion";

const Level2Interactions = () => {
  return (
    <>
      <p>
        <br></br>
        <br></br>
      </p>

      {/* Create a button that slightly scales up on hover. Add a press (tap) animation to the same button.*/}
      {/* For hover jitter, put the hover logic on a div, inside the button, div stays in pos solving the problem */}
      <motion.button
        className="bg-yellow-400 w-20 h-10 rounded-md font-bold"
        whileHover={{ y: -5, boxShadow: "0px 20px 40px rgba(10,20,30,40)" }}
        whileTap={{ scale: 0.8 }}>
        Click Me!
      </motion.button>
    </>
  );
};

export default Level2Interactions;
