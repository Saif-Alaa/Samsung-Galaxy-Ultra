import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Processor.css";

gsap.registerPlugin(ScrollTrigger);

const Processor = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useGSAP(
    () => {
      const video = videoRef.current;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        ".processor-phone",
        {
          opacity: 0,
          scale: 0.75,
          y: 100,
          rotateX: 12,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          ease: "power3.out",
        }
      );

      tl.fromTo(
        ".processor-frame",
        {
          opacity: 0,
          scale: 0.9,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.7"
      );

      tl.fromTo(
        ".processor-video",
        {
          opacity: 0,
          scale: 1.12,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.6"
      );

      tl.fromTo(
        ".processor-title",
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.5"
      );

      tl.fromTo(
        ".processor-subtitle",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        "-=0.5"
      );

      tl.fromTo(
        ".processor-game-title",
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.3"
      );

      tl.fromTo(
        ".processor-text",
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.3"
      );

      // تشغيل الفيديو مرة واحدة عند الوصول للجزء
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,

        onEnter: () => {
          if (!video) return;

          video.currentTime = 0;

          video.play().catch((error) => {
            console.log("Video play error:", error);
          });
        },
      });
    },
    {
      scope: sectionRef,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="processor-section"
    >
      <div className="processor-container">

        <div className="processor-heading">

          <h2 className="processor-title">
            Snapdragon 8 Elite Gen 5.
            <br />

            <span>
              A new level of performance.
            </span>
          </h2>

          <p className="processor-subtitle">
            Built to deliver faster performance,
            smoother gaming and better efficiency.
          </p>

        </div>


        <div className="processor-phone-area">

          <div className="processor-phone">

            <div className="processor-video">

              <video
  ref={videoRef}
  className="processor-video-element"
  playsInline
  muted
  loop
  preload="auto"
>
                <source
                  src="/assets/frame.mp4"
                  type="video/mp4"
                />
              </video>

            </div>

            <img
              src="/assets/FrameVid.png"
              alt="Samsung Galaxy S26 Ultra"
              className="processor-frame"
              draggable="false"
            />

          </div>

        </div>


        <p className="processor-game-title">
          Performance built for next-generation gaming
        </p>


        <div className="processor-text-container">

          <div className="processor-text-column">

            <p className="processor-text">
              Snapdragon 8 Elite Gen 5 delivers
              <span>
                powerful performance
              </span>
              for demanding apps, games and
              everyday tasks.
            </p>

            <p className="processor-text">
              Experience
              <span>
                smoother gameplay
              </span>
              with faster processing and
              improved graphics performance.
            </p>

          </div>


          <div className="processor-stat processor-text">

            <p className="processor-small">
              New
            </p>

            <p className="processor-big">
              Elite
              <br />
              Performance
            </p>

            <p className="processor-small">
              Snapdragon 8 Elite Gen 5
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Processor;