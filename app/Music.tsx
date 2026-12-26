"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";


const notes = [261.63, 329.63, 369.99, 392, 493.88, 523.25, 493.88, 392, 369.99, 329.63, 293.66, 329.63];

function synth() {
  const ac = new AudioContext();
  const tone = (f: number, at: number, len: number, vol: number, type: OscillatorType) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(vol, at + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, at + len);
    o.connect(g).connect(ac.destination); o.start(at); o.stop(at + len);
  };
  let n = 0, next = ac.currentTime + 0.1;
  const timer = setInterval(() => {
    while (next < ac.currentTime + 0.5) {
      tone(notes[n % notes.length], next, 1.6, 0.12, "triangle");
      if (n % 4 === 0) { tone(130.81, next, 2.4, 0.07, "sine"); tone(196, next, 2.4, 0.05, "sine"); }
      next += 0.55; n++;
    }
  }, 200);
  return () => { clearInterval(timer); void ac.close(); };
}

export default function Music() {
  const [on, setOn] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);

  const toggle = async () => {
    if (on) { stop.current?.(); stop.current = null; setOn(false); return; }
    setOn(true);
    const a = new Audio("/music.mp3"); a.loop = true;
    try { await a.play(); stop.current = () => a.pause(); }
    catch { stop.current = synth(); }
  };

  return (
    <motion.button className="music" onClick={toggle} aria-pressed={on}
      animate={{ scale: on ? [1, 1.12, 1] : 1 }} transition={{ repeat: on ? Infinity : 0, duration: 1.1 }}>
      {on ? "🔊 संगीत बंद" : "🎵 संगीत चलाएँ"}
    </motion.button>
  );
}