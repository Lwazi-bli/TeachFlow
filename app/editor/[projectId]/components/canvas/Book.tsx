import { RoundedBox } from "@react-three/drei";

export function Book() {
  return (
    <group position={[0, -0.72, 0]}>
      <RoundedBox args={[6.8, 0.25, 9.6]} radius={0.02}>
        <meshStandardMaterial color="#f2f0e8" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[6.9, 0.1, 9.7]} position={[0, 0.18, 0]} radius={0.02}>
        <meshStandardMaterial color="#ffffff" roughness={0.85} />
      </RoundedBox>
      <mesh position={[-3.45, 0.08, 0]}>
        <boxGeometry args={[0.2, 0.2, 9.3]} />
        <meshStandardMaterial color="#d9d7d0" />
      </mesh>
    </group>
  );
}
