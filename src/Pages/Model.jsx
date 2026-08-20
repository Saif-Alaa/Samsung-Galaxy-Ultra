import { useGLTF, Center } from "@react-three/drei";

const MODEL_PATH =
  "/models/SAMSUNG%20Galaxy%20S26%20Ultra.glb";

export default function Model({ color }) {
  const { scene } = useGLTF(MODEL_PATH);

  scene.traverse((child) => {
    if (!child.isMesh || !child.material) return;

    if (Array.isArray(child.material)) {
      child.material = child.material.map((material) =>
        material.clone()
      );
    } else {
      child.material = child.material.clone();
    }

    const applyColor = (material) => {

      // BACK
      if (material.name === "Glass back") {
        material.color.set(color);
        material.transparent = false;
        material.opacity = 1;
      }

      // PHONE FRAME
      if (
        material.name === "Frame (Sky Blue)" ||
        material.name === "Frame (Sky Blue).001"
      ) {
        material.color.set(color);
        material.transparent = false;
        material.opacity = 1;
      }

      // CAMERA FRAME
      if (
        material.name === "Camera Frame" ||
        material.name === "Camera Frame.001"
      ) {
        material.color.set(color);
        material.transparent = false;
        material.opacity = 1;
      }
    };

    if (Array.isArray(child.material)) {
      child.material.forEach(applyColor);
    } else {
      applyColor(child.material);
    }
  });

  return (
    <Center position={[0, -0.25, 0]}>
      <primitive
        object={scene}
        scale={8}
      />
    </Center>
  );
}

useGLTF.preload(MODEL_PATH);