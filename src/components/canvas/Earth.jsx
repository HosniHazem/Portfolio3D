/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
/* eslint-disable react/prop-types */
import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Earth = () => {
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

// A paused loop stays paused until something asks for a frame; kick it when it resumes.
const ResumeWhenShown = () => {
  const frameloop = useThree((state) => state.frameloop);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (frameloop !== "never") invalidate();
  }, [frameloop, invalidate]);
  return null;
};

// autoRotate makes the Earth redraw every frame for as long as the page is open, even
// while it is far off screen. The loop is paused while the canvas is not visible.
// This has to go through the <Canvas frameloop> prop: R3F re-applies that prop whenever
// the canvas re-renders (it does on scroll, to track its position), so setting the
// frameloop from inside the canvas would be silently undone on the next scroll.
const EarthCanvas = () => {
  const canvasRef = useRef(null);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin: "100px" }
    );
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Canvas
      ref={canvasRef}
      shadows
      frameloop={onScreen ? "demand" : "never"}
      dpr={[1, 2]}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6],
      }}
    >
      <ResumeWhenShown />
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
