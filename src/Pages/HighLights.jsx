import React, { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import "./HighLights.css";

const cards = [
  {
    id: "01",
    title: "Power that moves with you",
    description:
      "Fast performance built to handle demanding apps, games and everyday tasks.",
    type: "image",
    src: "/assets/CPU.png",
  },

  {
    id: "02",
    title: "Built for your next move",
    description:
      "A design that keeps everything you need within reach.",
    type: "image",
    src: "/assets/pin.png",
  },

  {
    id: "03",
    title: "Armor Aluminum",
    description:
      "Strong materials built to handle your everyday moments.",
    type: "image",
    src: "/assets/Phone.png",
  },

  {
    id: "04",
    title: "Made to stand out",
    description:
      "Smooth motion and detail from every angle.",
    type: "video",
    src: "/assets/hightlight-fourth.mp4",
  },

  {
    id: "05",
    title: "Capture every detail",
    description:
      "Turn everyday moments into something worth keeping.",
    type: "video",
    src: "/assets/hightlight-sec.mp4",
  },
];

const CARD_WIDTH = 500;
const GAP = 30;

const HighLights = () => {
  const containerRef = useRef(null);
  const sectionRef = useRef(null);

  /*
    الفيديوهات
  */

  const videoRefs = useRef([]);

  /*
    Horizontal Scroll
  */

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: [
      "start start",
      "end end",
    ],
  });

  const totalDistance =
    (cards.length - 1) *
    (CARD_WIDTH + GAP);

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -totalDistance]
  );


  /*
    تشغيل الفيديو مرة واحدة فقط
    عندما يصل الكارت الخاص به
  */

  useEffect(() => {

    const unsubscribe =
      scrollYProgress.on("change", (value) => {

        const currentDistance =
          value * totalDistance;


        videoRefs.current.forEach(
          (video, index) => {

            if (!video) return;

            const cardPosition =
              index *
              (CARD_WIDTH + GAP);

            const distance =
              Math.abs(
                currentDistance -
                cardPosition
              );


            /*
              الفيديو يبدأ عندما
              الكارت يقرب من المنتصف
            */

            if (
              distance < CARD_WIDTH * 0.45 &&
              video.dataset.played !== "true"
            ) {

              video.dataset.played =
                "true";


              video.play().catch(() => {});

            }

          }
        );

      });


    return () => {
      unsubscribe();
    };

  }, [
    scrollYProgress,
    totalDistance,
  ]);


  /*
    Header Animation
  */

  useEffect(() => {

    const section =
      sectionRef.current;

    if (!section) return;


    const observer =
      new IntersectionObserver(
        ([entry]) => {

          if (entry.isIntersecting) {

            section.classList.add(
              "is-visible"
            );

          }

        },
        {
          threshold: 0.15,
        }
      );


    observer.observe(section);


    return () => {
      observer.disconnect();
    };

  }, []);


  return (

    <section
      ref={sectionRef}
      className="highlights-section"
    >

      {/* =========================
          HEADER
      ========================= */}

      <div className="highlights-header">

        <h1>
          Highlights
        </h1>

        <p>
          Designed to bring more power,
          more detail and more freedom
          to your everyday life.
        </p>

      </div>


      {/* =========================
          HORIZONTAL SCROLL
      ========================= */}

      <div
        ref={containerRef}
        className="highlights-scroll-container"
      >

        <div className="highlights-sticky">

          <motion.div
            className="highlights-gallery"
            style={{ x }}
          >

            {cards.map((card, index) => (

              <article
                className="highlight-card"
                key={card.id}
              >

                {card.type === "image" ? (

                  <img
                    src={card.src}
                    alt={card.title}
                    draggable="false"
                  />

                ) : (

                  <video
                    ref={(element) => {
                      videoRefs.current[index] =
                        element;
                    }}
                    src={card.src}
                    muted
                    playsInline
                    preload="auto"
                  />

                )}


                <div
                  className="highlight-overlay"
                />


                <div
                  className="highlight-content"
                >

                  <span
                    className="highlight-number"
                  >
                    {card.id}
                  </span>

                  <h2>
                    {card.title}
                  </h2>

                  <p>
                    {card.description}
                  </p>

                </div>

              </article>

            ))}

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default HighLights;