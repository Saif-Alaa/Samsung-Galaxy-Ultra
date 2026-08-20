import { useEffect, useRef } from "react";
import * as THREE from "three";

const ParticleText = ({
  text = "Ultra",
  particleSize = 2.4,
  density = 3,
  color = "#d8d8d8",
  highlightColor = "#ffffff",
  scatter = 220,
  gatherDuration = 1600,
  stagger = 300,
  pointerRepel = 110,
  repelRadius = 190,
  idleDrift = 1.2,
  glow = true,
}) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let animationFrame;

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -1,
      1,
      1,
      -1,
      0.1,
      1000
    );

    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    container.appendChild(renderer.domElement);

    const geometry = new THREE.BufferGeometry();

    const material = new THREE.PointsMaterial({
      color,
      size: particleSize,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: glow
        ? THREE.AdditiveBlending
        : THREE.NormalBlending,
    });

    const points = new THREE.Points(
      geometry,
      material
    );

    scene.add(points);

    let particles = [];

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const createParticles = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;

      if (!width || !height) return;

      renderer.setSize(width, height);

      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;

      camera.updateProjectionMatrix();

    const canvas = document.createElement("canvas");

const canvasWidth = 1800;
const canvasHeight = 500;

canvas.width = canvasWidth;
canvas.height = canvasHeight;

const ctx = canvas.getContext("2d");

ctx.clearRect(
  0,
  0,
  canvasWidth,
  canvasHeight
);


// =============================
// RESPONSIVE ULTRA SIZE
// =============================

let fontSize = Math.min(
  360,
  width * .90
);

const targetWidth =
  canvasWidth * 0.72;

ctx.font =
  `900 ${fontSize}px Arial`;

const measured =
  ctx.measureText(text).width;

if (measured > targetWidth) {
  fontSize *=
    targetWidth / measured;
}

ctx.font =
  `900 ${fontSize}px Arial`;

ctx.textAlign = "center";
ctx.textBaseline = "middle";

ctx.fillStyle = "#ffffff";

ctx.fillText(
  text,
  canvasWidth / 2,
  canvasHeight / 2
);

      const imageData =
        ctx.getImageData(
          0,
          0,
          canvasWidth,
          canvasHeight
        );

      const newParticles = [];

      const step = Math.max(
        2,
        density
      );

      for (
        let y = 0;
        y < canvasHeight;
        y += step
      ) {
        for (
          let x = 0;
          x < canvasWidth;
          x += step
        ) {
          const index =
            (y * canvasWidth + x) * 4;

          const alpha =
            imageData.data[index + 3];

          if (alpha > 100) {
const targetX =
  (x - canvasWidth / 2) *
  (width / canvasWidth);

const targetY =
  -(y - canvasHeight / 2) *
  (width / canvasWidth);

            const angle =
              Math.random() *
              Math.PI *
              2;

            const distance =
              80 +
              Math.random() *
              scatter;

            newParticles.push({
              x:
                Math.cos(angle) *
                distance,

              y:
                Math.sin(angle) *
                distance,

              z:
                (Math.random() - 0.5) *
                scatter,

              targetX,
              targetY,
              targetZ:
                (Math.random() - 0.5) *
                20,

              vx: 0,
              vy: 0,

              seed: Math.random(),

              delay:
                Math.random() *
                stagger,
            });
          }
        }
      }

      particles = newParticles;

      const positions =
        new Float32Array(
          particles.length * 3
        );

      particles.forEach(
        (particle, index) => {
          const i = index * 3;

          positions[i] =
            particle.x;

          positions[i + 1] =
            particle.y;

          positions[i + 2] =
            particle.z;
        }
      );

      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
          positions,
          3
        )
      );
    };

    createParticles();

    const resizeObserver =
      new ResizeObserver(() => {
        createParticles();
      });

    resizeObserver.observe(
      container
    );

    const handlePointerMove = (event) => {
      const rect =
        container.getBoundingClientRect();

      pointer.x =
        event.clientX -
        rect.left -
        rect.width / 2;

      pointer.y =
        -(event.clientY -
          rect.top -
          rect.height / 2);

      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    container.addEventListener(
      "pointermove",
      handlePointerMove
    );

    container.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    const startTime = performance.now();

    const animate = (now) => {
      animationFrame =
        requestAnimationFrame(
          animate
        );

      const elapsed =
        now - startTime;

      const positionAttribute =
        geometry.attributes.position;

      if (!positionAttribute) return;

      particles.forEach(
        (particle, index) => {
          const i = index * 3;

          /*
            وقت تجميع Ultra
          */

          const particleTime =
            elapsed -
            particle.delay;

          if (particleTime < 0) {
            return;
          }

          const progress =
            Math.min(
              particleTime /
                gatherDuration,
              1
            );

          const eased =
            1 -
            Math.pow(
              1 - progress,
              4
            );

          const baseX =
            particle.x +
            (particle.targetX -
              particle.x) *
              eased;

          const baseY =
            particle.y +
            (particle.targetY -
              particle.y) *
              eased;

          let x = baseX;
          let y = baseY;

          /*
            حركة بسيطة أثناء الوقوف
          */

          x +=
            Math.sin(
              now * 0.001 +
              particle.seed * 20
            ) *
            idleDrift;

          y +=
            Math.cos(
              now * 0.0012 +
              particle.seed * 15
            ) *
            idleDrift;

          /*
            تأثير الرمل حول الماوس
          */

          if (
            pointer.active &&
            progress >= 1
          ) {
            const dx =
              x - pointer.x;

            const dy =
              y - pointer.y;

            const distance =
              Math.sqrt(
                dx * dx +
                dy * dy
              );

            if (
              distance <
              repelRadius
            ) {
              const normalized =
                1 -
                distance /
                  repelRadius;

              /*
                الاتجاه الدائري
              */

              const angle =
                Math.atan2(
                  dy,
                  dx
                );

              const radialForce =
                Math.pow(
                  normalized,
                  2
                ) *
                pointerRepel;

              /*
                حركة للخارج
              */

              x +=
                Math.cos(angle) *
                radialForce;

              y +=
                Math.sin(angle) *
                radialForce;

              /*
                حركة جانبية
                تعمل شكل الدوامة
              */

              const swirl =
                normalized *
                pointerRepel *
                0.55;

              x +=
                -Math.sin(angle) *
                swirl;

              y +=
                Math.cos(angle) *
                swirl;

              /*
                اهتزاز الرمل
              */

              x +=
                Math.sin(
                  now * 0.015 +
                  particle.seed * 100
                ) *
                normalized *
                8;

              y +=
                Math.cos(
                  now * 0.013 +
                  particle.seed * 80
                ) *
                normalized *
                8;
            }
          }

          /*
            رجوع سلس لمكان particle
          */

          positionAttribute.array[i] +=
            (x -
              positionAttribute
                .array[i]) *
            0.16;

          positionAttribute.array[
            i + 1
          ] +=
            (y -
              positionAttribute
                .array[i + 1]) *
            0.16;

          positionAttribute.array[
            i + 2
          ] +=
            (
              particle.targetZ -
              positionAttribute
                .array[i + 2]
            ) *
            0.08;
        }
      );

      positionAttribute.needsUpdate =
        true;

      renderer.render(
        scene,
        camera
      );
    };

    animate(performance.now());

    return () => {
      cancelAnimationFrame(
        animationFrame
      );

      resizeObserver.disconnect();

      container.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      container.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      geometry.dispose();

      material.dispose();

      renderer.dispose();

      if (
        renderer.domElement.parentNode
      ) {
        renderer.domElement.parentNode.removeChild(
          renderer.domElement
        );
      }
    };
  }, [
    text,
    particleSize,
    density,
    color,
    scatter,
    gatherDuration,
    stagger,
    pointerRepel,
    repelRadius,
    idleDrift,
    glow,
  ]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
      }}
    />
  );
};

export default ParticleText;