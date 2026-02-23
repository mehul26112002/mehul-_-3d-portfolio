import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Background3D } from './Background3D';
import { FloatingShape } from './FloatingShape';
import { Environment, ContactShadows } from '@react-three/drei';

export function Scene() {
  return (
    <div className="fixed inset-0 -z-10 bg-dark-bg">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Background3D />
          
          <group position={[2, 0, 0]}>
             <FloatingShape />
          </group>

          <Environment preset="city" />
          <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={20} blur={1} far={4.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}
