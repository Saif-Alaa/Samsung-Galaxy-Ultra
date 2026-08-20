import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
} from "@react-three/drei";

import Model from "./Model.jsx";
import "./Product3D.css";

export default function Product3D() {
  const [phoneColor, setPhoneColor] = useState("#15151A");

  const colors = [
    {
      name: "Cobalt Violet",
      value: "#62548A",
    },
    {
      name: "Sky Blue",
      value: "#9DBED8",
    },
    {
      name: "Black",
      value: "#15151A",
    },
    {
      name: "Silver Shadow",
      value: "#8C8A84",
    },
  ];

  return (
    <section className="product-3d-section">

   

      {/* 3D MODEL */}
      <div className="product-3d-view">

        <Canvas
          camera={{
            position: [0, 0, 4.8],
            fov: 32,
          }}
          dpr={[1, 2]}
        >

          <ambientLight intensity={0.7} />

          <directionalLight
            position={[4, 6, 5]}
            intensity={2.5}
          />

          <directionalLight
            position={[-4, 2, -3]}
            intensity={1.2}
          />

          <Environment
            preset="studio"
            environmentIntensity={0.8}
          />

          <Model color={phoneColor} />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            enableRotate={true}
            target={[0, -0.15, 0]}
          />

        </Canvas>

      </div>


      {/* PRODUCT INFO */}
      <div className="product-info">

        <h2>
          Samsung Galaxy S26 Ultra
        </h2>

        <p>
          Galaxy S26 Ultra
        </p>

        {/* COLORS */}
        <div className="phone-colors">

          {colors.map((item) => (

            <button
              key={item.name}
              className={`phone-color ${
                phoneColor === item.value
                  ? "active"
                  : ""
              }`}
              style={{
                backgroundColor: item.value,
              }}
              onClick={() =>
                setPhoneColor(item.value)
              }
              aria-label={item.name}
              title={item.name}
            />

          ))}

        </div>

      </div>

    </section>
  );
}