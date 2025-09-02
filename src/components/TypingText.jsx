import React, { useState, useEffect } from "react";

/**
 * Props:
 *  - text (string) - full text to type
 *  - speed (ms per char)
 */
export default function TypingText({ text = "", speed = 30 }) {
    const [output, setOutput] = useState("");

    useEffect(() => {
        setOutput("");
        let i = 0;
        const id = setInterval(() => {
            setOutput((s) => s + text[i]);
            i++;
            if (i >= text.length) clearInterval(id);
        }, speed);
        return () => clearInterval(id);
    }, [text, speed]);

    return <p className="typing">{output}</p>;
}
