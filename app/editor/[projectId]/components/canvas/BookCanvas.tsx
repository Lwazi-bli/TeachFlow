"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, SoftShadows } from "@react-three/drei";
import { Desk } from "@/app/editor/[projectId]/components/canvas/Desk";
import { Book } from "@/app/editor/[projectId]/components/canvas/Book";
import { PageContent } from "@/app/editor/[projectId]/components/canvas/PageContent";
import type { SupportedLanguage } from "@/lib/types";

interface BookCanvasProps {
  html: string;
  plainText: string;
  language: SupportedLanguage;
  onTextChange: (html: string, plainText: string) => void;
}

export function BookCanvas({ html, plainText, language, onTextChange }: BookCanvasProps) {
  return (
    <div className="desk-bg h-[680px] w-full border border-ms-border">
      <Canvas camera={{ position: [0, 3.5, 6], fov: 45 }} shadows dpr={[1, 1.5]}>
        <SoftShadows size={32} samples={8} />
        <ambientLight intensity={0.45} />
        <directionalLight castShadow position={[4, 8, 4]} intensity={0.8} />
        <Desk />
        <Book />
        <PageContent html={html} plainText={plainText} language={language} onTextChange={onTextChange} />
        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={10}
          minPolarAngle={0.7}
          maxPolarAngle={1.2}
          maxAzimuthAngle={0.35}
          minAzimuthAngle={-0.35}
        />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
