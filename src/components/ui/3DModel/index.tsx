"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import { MODEL_PATHS } from "@/constants";
import { useRef, useState, useEffect } from "react";

useGLTF.preload("/model/logo.glb");

// ✅ Model (ONLY animation here)
function Model({ scale }: { scale: number }) {
  const { scene } = useGLTF(MODEL_PATHS.logo);
  const floatRef = useRef<any>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(t * 0.4) * 0.03;
      floatRef.current.position.x = Math.cos(t * 0.3) * 0.02;
      floatRef.current.position.z = Math.sin(t * 0.5) * 0.02;

      floatRef.current.rotation.y = Math.sin(t * 0.3) * 0.08;
      floatRef.current.rotation.x = 1.45 + Math.sin(t * 0.2) * 0.02;
    }
  });

  return (
    <group>
      <group ref={floatRef}>
        {/* ✅ use dynamic scale */}
        <group scale={scale} position={[0, -0.2, 0]}>
          <primitive object={scene} />
        </group>
      </group>
    </group>
  );
}

// ✅ Main component (responsive logic here)
export default function ThreeDModel() {
  const [scale, setScale] = useState(0.09);
  const [cameraZ, setCameraZ] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setScale(0.06);
        setCameraZ(5);
      } else if (width < 1024) {
        setScale(0.075);
        setCameraZ(4);
      } else {
        setScale(0.09);
        setCameraZ(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full h-[350px] sm:h-[450px] md:h-[500px]">
      <Canvas
        camera={{ position: [0, 0, cameraZ], fov: 50 }}
        gl={{ outputColorSpace: "srgb" }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[2, 2, 2]} intensity={2} />
        <directionalLight position={[-2, -2, -2]} intensity={0.8} />
        <pointLight position={[0, 1, 2]} intensity={1.2} />

        <Environment preset="city" />

        <Model scale={scale} />

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}