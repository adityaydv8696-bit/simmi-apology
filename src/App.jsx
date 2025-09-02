import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import MusicPlayer from "./components/MusicPlayer";
import Home from "./pages/Home";
import Why from "./pages/Why";
import Surprise from "./pages/Surprise";

export default function App() {
  const location = useLocation();
  return (
    <div className="app-root">
      <Header />
      <MusicPlayer />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/why" element={<Why />} />
          <Route path="/surprise" element={<Surprise />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
