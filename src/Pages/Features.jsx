import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./Features.css";

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {

      /* =========================
         SECTION HEADING
      ========================= */

      gsap.fromTo(
        ".features-heading h1",
        {
          y: 100,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".features-heading",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );


      /* =========================
         PRODUCT TITLE
      ========================= */

      gsap.fromTo(
        ".features-product-title h2",
        {
          y: 100,
          opacity: 0,
          filter: "blur(10px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,

          stagger: 0.18,

          ease: "power3.out",

          scrollTrigger: {
            trigger: ".features-product-title",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );


      /* =========================
         MAIN IMAGE
      ========================= */

      gsap.fromTo(
        ".feature-main-wrapper",
        {
          y: 100,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".feature-main-wrapper",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );


      /* =========================
         MAIN IMAGE INSIDE
      ========================= */

      gsap.fromTo(
        ".feature-main-image",
        {
          scale: 1.18,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.5,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".feature-main-wrapper",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );


      /* =========================
         SECONDARY CARDS
      ========================= */

      gsap.fromTo(
        ".feature-secondary-card",
        {
          y: 100,
          opacity: 0,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,

          stagger: 0.25,

          ease: "power3.out",

          scrollTrigger: {
            trigger: ".feature-secondary-wrapper",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );


      /* =========================
         SECONDARY IMAGES
      ========================= */

      gsap.fromTo(
        ".feature-secondary-image",
        {
          scale: 1.15,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.4,

          stagger: 0.25,

          ease: "power3.out",

          scrollTrigger: {
            trigger: ".feature-secondary-wrapper",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );


      /* =========================
         TEXT
      ========================= */

      gsap.fromTo(
        ".feature-text",
        {
          y: 60,
          opacity: 0,
          filter: "blur(8px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,

          stagger: 0.2,

          ease: "power3.out",

          scrollTrigger: {
            trigger: ".feature-text-container",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

    },
    {
      scope: sectionRef,
    }
  );


  return (
    <section
      ref={sectionRef}
      className="features-section"
    >

      <div className="features-container">


        {/* =========================
            HEADING
        ========================= */}

        <div className="features-heading">

          <h1>
            Explore the full story.
          </h1>

        </div>


        {/* =========================
            PRODUCT TITLE
        ========================= */}

        <div className="features-product-title">

          <h2>
            Samsung.
          </h2>

          <h2>
            Built for the next generation.
          </h2>

        </div>


        {/* =========================
            MAIN IMAGE
        ========================= */}

        <div className="feature-main-wrapper">

          <img
            src="/assets/Frame1.jpeg"
            alt="Samsung Galaxy"
            className="feature-main-image"
          />

        </div>


        {/* =========================
            SECONDARY IMAGES
        ========================= */}

        <div className="feature-secondary-wrapper">

          <div className="feature-secondary-card">

            <img
              src="/assets/Frame2.png"
              alt="Samsung Galaxy design"
              className="feature-secondary-image"
            />

          </div>


          <div className="feature-secondary-card">

            <img
              src="/assets/Frame3.jpeg"
              alt="Samsung Galaxy technology"
              className="feature-secondary-image"
            />

          </div>

        </div>


        {/* =========================
            TEXT
        ========================= */}

        <div className="feature-text-container">

          <div className="feature-text-column">

            <p className="feature-text">

              Samsung Galaxy is designed to bring{" "}

              <span>
                powerful performance
              </span>{" "}

              and intelligent technology into
              everything you do.

            </p>

          </div>


          <div className="feature-text-column">

            <p className="feature-text">

              From the display to the camera,
              every detail is built to give you{" "}

              <span>
                more freedom and more control
              </span>{" "}

              throughout your day.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Features;