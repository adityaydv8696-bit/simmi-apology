import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Hearts from "../components/Hearts";

/* Full heartfelt apology letter (shown whole) */
const FULL_LETTER = `Simmi — I know I messed up, and I’m really sorry. I miss you more than I can put into words.
I miss our late-night talks when we shared everything without holding back. I miss the way you cared — the small, quiet things you did that made me feel safe and loved.
I miss our walks together, the way we would get lost in conversation, and the laughter that made ordinary days feel special.

I shouldn’t have taken you for granted. I shouldn’t have made you feel unimportant or unheard. I know my actions hurt you, and that’s my fault.
There are no good excuses — only the wish that I could go back and do it differently.

All I can do now is promise to be better. I promise to listen more than I speak, to be present when you need me, to hold you when things are hard, and to celebrate you when things go well.
I promise to protect what we have, to cherish our late-night talks, to keep making time to walk beside you, and to show up with love and patience every day.

If you can find it in your heart to forgive me, I will spend every day showing you that your trust in me was not misplaced.
Please give me one more chance to make this right. I am truly sorry. I love you, Simmi. ❤️`;

export default function Home() {
    const containerRef = useRef(null);
    const [noPos, setNoPos] = useState({ x: 70, y: 60 }); // percent
    const [confetti, setConfetti] = useState([]);
    const [forgiven, setForgiven] = useState(false);

    // move No button away from pointer smoothly
    const runAway = (clientX, clientY) => {
        const box = containerRef.current?.getBoundingClientRect();
        if (!box) return;
        const px = (clientX - box.left) / box.width * 100;
        const py = (clientY - box.top) / box.height * 100;
        const newX = Math.min(92, Math.max(6, 100 - px + (Math.random() * 20 - 10)));
        const newY = Math.min(86, Math.max(12, 100 - py + (Math.random() * 20 - 10)));
        setNoPos({ x: newX, y: newY });
    };

    const handleNoHover = (e) => {
        const clientX = e.clientX || (e.touches && e.touches[0]?.clientX);
        const clientY = e.clientY || (e.touches && e.touches[0]?.clientY);
        runAway(clientX, clientY);
    };

    // Confetti particles for Forgive
    const triggerForgive = () => {
        // try to play music
        const audio = document.getElementById("bg-audio");
        if (audio) audio.play().catch(() => { });
        // create simple confetti particles
        const parts = Array.from({ length: 24 }).map((_, i) => ({
            id: `${Date.now()}-${i}`,
            left: Math.random() * 100,
            char: ["💖", "✨", "🌸", "🎉", "💫"][Math.floor(Math.random() * 5)],
            rot: Math.random() * 360,
            delay: Math.random() * 0.35,
        }));
        setConfetti(parts);
        setForgiven(true);
        // remove confetti after 1.6s
        setTimeout(() => setConfetti([]), 1600);
    };

    useEffect(() => {
        // position No button randomly on mount a bit
        setNoPos({ x: 68 + Math.random() * 6, y: 56 + Math.random() * 8 });
    }, []);

    return (
        <motion.main
            className="page-wrap home-page"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            ref={containerRef}
        >
            <Hearts count={20} />

            <div className="card">
                <motion.h1 className="headline" initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>
                    Simmi — I need to say this properly
                </motion.h1>

                <motion.div className="letter-box" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <p className="letter-text">{FULL_LETTER.split("\n").map((line, idx) => <span key={idx}>{line}<br /></span>)}</p>
                </motion.div>

                <div className="controls">
                    <motion.button
                        className="btn primary"
                        whileTap={{ scale: 0.97 }}
                        onClick={triggerForgive}
                    >
                        Forgive ❤️
                    </motion.button>

                    <motion.button
                        className="btn danger"
                        style={{ position: "absolute", left: `${noPos.x}%`, top: `${noPos.y}%`, transform: "translate(-50%,-50%)" }}
                        onMouseEnter={handleNoHover}
                        onTouchStart={handleNoHover}
                        whileTap={{ scale: 0.9 }}
                        title="Try to click me"
                    >
                        No 😈
                    </motion.button>

                    <motion.button
                        className="btn alt"
                        onClick={() => window.location.href = "/surprise"}
                        whileHover={{ scale: 1.03 }}
                    >
                        Surprise 🎁
                    </motion.button>
                </div>

                {forgiven && (
                    <motion.div className="forgiven-banner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                        <div className="big-emoji">💖</div>
                        <h3>Thank you, Simmi — from the bottom of my heart.</h3>
                        <p>I will spend my days proving this to you.</p>
                    </motion.div>
                )}
            </div>

            {/* confetti overlay */}
            <div className="confetti-layer" aria-hidden="true">
                {confetti.map(p => (
                    <motion.div
                        key={p.id}
                        className="confetti"
                        initial={{ y: 0, opacity: 0, scale: 0 }}
                        animate={{ y: -220 - Math.random() * 120, opacity: 1, scale: 1 }}
                        transition={{ delay: p.delay, duration: 0.9 }}
                        style={{ left: `${p.left}%`, rotate: p.rot }}
                    >
                        {p.char}
                    </motion.div>
                ))}
            </div>
        </motion.main>
    );
}
