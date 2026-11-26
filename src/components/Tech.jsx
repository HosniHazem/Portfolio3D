/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import React, { Suspense, useState, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  View,
  PerspectiveCamera,
  OrbitControls,
  Preload,
} from "@react-three/drei";
import { Ball } from "./canvas/Ball";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";

// Every skill ball shares ONE WebGL context.
//
// Each ball used to get its own <Canvas>, i.e. its own WebGL context. Browsers keep
// only about 16 alive per page and silently drop the oldest when more are created —
// with 14 balls plus the hero desk and the Earth, the page was already at that limit,
// and a few more balls made the hero render blank. Each ball is now a drei <View>: an
// ordinary DOM box that is drawn into the single shared canvas below, scissored to the
// box's position on screen.

// The old per-ball canvases rendered on demand, so the balls held still unless dragged.
// The shared canvas has to redraw while the page scrolls to keep each ball on its box;
// stopping its clock keeps <Float> from drifting on those redraws, so they still hold still.
const FreezeClock = () => {
  const clock = useThree((state) => state.clock);
  useEffect(() => {
    clock.autoStart = false;
    clock.stop();
  }, [clock]);
  return null;
};

// The shared canvas is fixed to the viewport while the boxes scroll with the page,
// so it redraws on scroll and resize to follow them.
//
// Two frames, not one, plus a trailing redraw once scrolling stops: a <View> only notices
// it has come on screen while rendering, and needs a further frame to actually draw.
// With a single frame per event, the last scroll event could reveal the balls and leave
// them blank until the next one.
const RedrawOnScroll = () => {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    let settle;
    const redraw = () => {
      invalidate(2);
      clearTimeout(settle);
      settle = setTimeout(() => invalidate(2), 120);
    };
    window.addEventListener("scroll", redraw, { passive: true });
    window.addEventListener("resize", redraw);
    return () => {
      clearTimeout(settle);
      window.removeEventListener("scroll", redraw);
      window.removeEventListener("resize", redraw);
    };
  }, [invalidate]);
  return null;
};

// Same scene as the old per-ball canvas: R3F's default camera (fov 75, z = 5), the
// ball's own lights, and drag-to-rotate. Each view has its own camera and controls,
// so dragging one ball rotates only that ball.
const BallView = ({ icon }) => (
  <View className="w-28 h-28">
    <Suspense fallback={null}>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
      <OrbitControls enableZoom={false} />
      <Ball imgUrl={icon} />
    </Suspense>
  </View>
);

const Tech = () => {
  const [maxVisible, setMaxVisible] = useState(20);

  useEffect(() => {
    // Set max visible balls based on device capabilities
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    setMaxVisible(isMobile ? 10 : 20); // Reduce visible balls on mobile
  }, []);

  return (
    <>
      <div className="flex flex-row flex-wrap justify-center gap-10">
        {technologies.slice(0, maxVisible).map((technology) => (
          <div className="w-28 h-28" key={technology.name}>
            <BallView icon={technology.icon} />
          </div>
        ))}
      </div>

      <Canvas
        frameloop="demand"
        dpr={[1, 2]}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 10,
        }}
      >
        <View.Port />
        <FreezeClock />
        <RedrawOnScroll />
        <Preload all />
      </Canvas>
    </>
  );
};

export default SectionWrapper(Tech, "");
