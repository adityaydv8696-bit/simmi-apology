import React, { useRef, useState, useEffect } from "react";

/**
 * Simple persistent music player.
 * The audio element has id="bg-audio" so other components (Home) can trigger it.
 */
export default function MusicPlayer() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        // keep state synced if user interacts via other components
        const audio = audioRef.current;
        if (!audio) return;
        const onPlay = () => setIsPlaying(true);
        const onPause = () => setIsPlaying(false);
        audio.addEventListener("play", onPlay);
        audio.addEventListener("pause", onPause);
        return () => {
            audio.removeEventListener("play", onPlay);
            audio.removeEventListener("pause", onPause);
        };
    }, []);

    const toggle = async () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
            try { await audio.play(); } catch (e) { /* autoplay blocked */ }
        } else {
            audio.pause();
        }
    };

    return (
        <div className="music-player">
            <button className={`music-btn`} onClick={toggle}>
                🎵 Play / Pause
            </button>
            <audio id="bg-audio" ref={audioRef} src="/love-song.mp3" loop preload="auto" />
        </div>
    );
}
