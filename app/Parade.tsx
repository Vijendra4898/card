"use client";
import { motion, MotionConfig } from "framer-motion";
import Hathi from "./Hathi";

const baraat = ["🎺", "💃", "🥁", "🕺", "horse", "💃", "🐘", "🎉", "🐘"];
const falling = ["🌸", "🌼", "🍃", "🌺", "✨"];

export default function Parade() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="toran" aria-hidden>
        {Array.from({ length: 24 }, (_, i) => (
          <motion.span key={i} animate={{ rotate: [-12, 12, -12] }}
            transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}>
            {i % 2 ? "🍃" : "🌼"}
          </motion.span>
        ))}
      </div>

      {Array.from({ length: 18 }, (_, i) => (
        <motion.span key={i} aria-hidden className="fall" style={{ left: `${(i * 57) % 100}%` }}
          animate={{ y: "110vh", x: [0, 30, -30, 0], rotate: 360 }}
          transition={{ repeat: Infinity, duration: 7 + (i % 5), delay: i * 0.5, ease: "linear" }}>
          {falling[i % falling.length]}
        </motion.span>
      ))}

      <div className="parade" aria-hidden>
        <motion.div className="march" initial={{ x: "100vw" }} animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}>
          {baraat.map((e, i) => (
            <motion.span key={i} animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: e === "🐘" ? 1.2 : 0.6, delay: i * 0.12 }}>
              {e === "horse" ? <span className="groom"><i>🤴</i>🐎</span> : e === "🐘" ? <Hathi /> : e}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </MotionConfig>
  );
}