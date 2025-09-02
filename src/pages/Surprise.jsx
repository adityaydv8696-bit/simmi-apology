import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Surprise() {
    const [unlocked, setUnlocked] = useState(false);

    return (
        <motion.main className="page-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="card">
                <h2 className="headline">A small surprise for you 🎁</h2>

                {!unlocked ? (
                    <>
                        <p className="letter-text">Click below to see something I made just for you.</p>
                        <button className="btn primary" onClick={() => setUnlocked(true)}>Unlock surprise</button>
                    </>
                ) : (
                    <div className="surprise-box">
                        <div className="big-emoji">🌸🥰</div>
                        <p className="letter-text">Simmi — you are the kindest and bravest person I know. I’m grateful for every moment with you.</p>
                        <button className="btn alt" onClick={() => alert("Sent a virtual bouquet 🌷 and a promise ❤️")}>Send virtual bouquet</button>
                    </div>
                )}
            </div>
        </motion.main>
    );
}
