import { Plane } from "@react-three/drei";

export function Desk() {
  return (
    <Plane args={[24, 16]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
      <meshStandardMaterial color="#8b5a3c" roughness={0.9} metalness={0.05} />
    </Plane>
  );
}
