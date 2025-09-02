import React from "react";
import { motion } from "framer-motion";

export default function Why() {
    return (
        <motion.main className="page-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="card">
                <h2 className="headline">Why I'm truly sorry</h2>
                <p className="letter-text">
                    Simmi, I want to be honest — it wasn’t one small thing. It was how I failed
                    to keep cherishing you every day. I sometimes spoke before listening. I sometimes
                    chose comfort over effort. I see now how that made you feel distant and hurt.
                </p>

                <p className="letter-text">
                    What I promise now is simple and sincere: more presence, more listening,
                    more patience. I promise to choose you — your feelings, your dreams, your quiet moments —
                    and to protect the love we built together.
                </p>

                <button className="btn primary" onClick={() => window.location.href = "/"}>Back to letter</button>
            </div>
        </motion.main>
    );
}
