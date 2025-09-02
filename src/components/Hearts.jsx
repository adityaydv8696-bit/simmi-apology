import React from "react";

/* Falling hearts background */
export default function Hearts({ count = 16 }) {
    const items = Array.from({ length: count }).map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const dur = 6 + Math.random() * 6;
        const scale = 0.8 + Math.random() * 0.8;
        return (
            <div
                key={i}
                className="heart"
                style={{
                    left: `${left}%`,
                    animationDelay: `${delay}s`,
                    animationDuration: `${dur}s`,
                    transform: `scale(${scale})`
                }}
            >
                ❤
            </div>
        );
    });
    return <div className="hearts-wrapper" aria-hidden="true">{items}</div>;
}
