"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { couples, wedding, events } from "./data";
import Stars from "./Stars";
import Music from "./Music";
import Parade from "./Parade";

const main = couples[0].photo;
const chapters = [
  { shape: "sphere", title: "आपको निमंत्रण है", text: "ऊपर की ओर स्वाइप करें ↑", photo: main },
  ...couples.flatMap((c) => [
    { shape: `text:${c.first}|♥|${c.second}`, title: `${c.first} संग ${c.second}`, text: c.family || c.message, photo: c.photo },
    { shape: "baraat", title: c.baraatTitle, text: c.baraatText, photo: c.photo },
  ]),
  { shape: "rings", title: "कार्यक्रम", text: "", photo: main },
  { shape: "text:27·01|2027", title: wedding.text, text: `📍 ${wedding.venue}`, photo: main },
  { shape: "heart", title: "आप आएँगे ना?", text: "", photo: main },
];

export default function Page() {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  const [noPic, setNoPic] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress);
  useMotionValueEvent(scrollYProgress, "change", (v) => setI(Math.round(v * (chapters.length - 1))));
  useEffect(() => { const t = setTimeout(() => setReady(true), 1800); return () => clearTimeout(t); }, []);
  const c = chapters[i];

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        <motion.div key={c.photo} className="photo" style={{ backgroundImage: `url(${c.photo})` }}
          initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 0.35, scale: 1.05 }}
          exit={{ opacity: 0 }} transition={{ duration: 1.2 }} />
      </AnimatePresence>
      <AnimatePresence>
        {!ready && (
          <motion.div className="loader" exit={{ opacity: 0, scale: 1.4 }} transition={{ duration: 0.9 }}>
            <motion.span animate={{ rotateY: 360 }} transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}>💍</motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="bar" style={{ scaleX: bar }} />
      <Music />
      {ready && <Parade />}
      {ready && (
        <motion.header className="top" initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }}>
          <motion.div className="ganesh" animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
            {noPic ? "ॐ" : <img src="/ganesh.png" alt="श्री गणेश" onError={() => setNoPic(true)} />}
          </motion.div>
          <small>॥ श्री गणेशाय नमः ॥</small>
          <h2>शुभ विवाह</h2>
        </motion.header>
      )}
      <Stars shape={ready ? c.shape : "sphere"} />
      <div className="hud">
        <AnimatePresence mode="wait">
          <motion.div key={i} className="glass"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45 }}>
            <h1>{c.title}</h1>
            {c.text && <p className="lead">{c.text}</p>}
            {c.shape === "rings" && (
              <div className="grid">
                {events.map(([icon, name, when], k) => (
                  <motion.div key={name} className="event"
                    initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 + k * 0.12 }}>
                    <span>{icon}</span>
                    <div><strong>{name}</strong><small>{when}</small></div>
                  </motion.div>
                ))}
              </div>
            )}
            {c.shape === "heart" && (
              <a className="btn" target="_blank" rel="noopener"
                href={`https://wa.me/?text=${encodeURIComponent("हम शादी में ज़रूर आएँगे 🎉")}`}>हाँ, हम आएँगे</a>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      {chapters.map((_, k) => <section key={k} />)}
    </MotionConfig>
  );
}