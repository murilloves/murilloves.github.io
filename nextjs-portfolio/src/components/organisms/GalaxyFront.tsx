"use client";

import React, { useState, useEffect, useRef } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  shine: number;
  animationDelay: number;
}

const MurilloGalaxyPresentation: React.FC = () => {
  const [skyGradientIndex, setSkyGradientIndex] = useState(0);
  const [isStarsVisible, setIsStarsVisible] = useState(false);
  const [stars, setStars] = useState<Star[]>([]);
  const sectionStarsRef = useRef<HTMLDivElement>(null);
  const typingIndexRef = useRef(0);
  const textElementsRef = useRef<HTMLSpanElement[]>([]);

  const skyGradients = [
    "linear-gradient(to bottom, #00000c 85%,#020111 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #1F1C2C, #1D3E5A 100%)",
    "linear-gradient(to bottom, #1D3E5A, #3D7EAA 100%)",
    "linear-gradient(to bottom, #1F1C2C, #1D3E5A 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #1F1C2C, #423D5B)",
    "linear-gradient(to bottom, #423D5B, #928DAB)",
    "linear-gradient(to bottom, #1F1C2C, #423D5B)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #1F1C2C, #113355)",
    "linear-gradient(to bottom, #113355, #516395)",
    "linear-gradient(to bottom, #1F1C2C, #113355)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #1F1C2C, #211345)",
    "linear-gradient(to bottom, #211345, #614385)",
    "linear-gradient(to bottom, #1F1C2C, #211345)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #1F1C2C, #5D9ECA 100%)",
    "linear-gradient(to bottom, #3D7EAA, #FFE47A 100%)",
    "linear-gradient(to bottom, #1F1C2C, #5D9ECA 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #1F1C2C, #FF5252 100%)",
    "linear-gradient(to bottom, #DC2424, #4A569D 100%)",
    "linear-gradient(to bottom, #1F1C2C, #FF5252 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #00000c 85%,#020111 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
    "linear-gradient(to bottom, #020111 60%,#20202c 100%)",
    "linear-gradient(to bottom, #020111 85%,#191621 100%)",
  ];

  // Generate stars once on component mount
  const generateStars = (): Star[] => {
    const newStars: Star[] = [];
    for (let i = 0; i < 500; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 105 - 5,
        y: Math.random() * 105 - 5,
        size: Math.floor(Math.random() * 3) + 1,
        shine: Math.random() * 0.3 + 0.4,
        animationDelay: Math.random() * 18,
      });
    }
    return newStars;
  };

  const typeWriter = (
    element: HTMLSpanElement | null,
    text: string,
    n: number
  ) => {
    if (!element) return;

    if (n < text.length) {
      element.innerHTML = text.substring(0, n + 1);
      element.style.display = "inline-block";
      setTimeout(() => {
        typeWriter(element, text, n + 1);
      }, Math.floor(Math.random() * 35) + 35);
    } else if (typingIndexRef.current < textElementsRef.current.length - 1) {
      typingIndexRef.current++;
      const nextElement = textElementsRef.current[typingIndexRef.current];
      const delay = parseInt(nextElement?.getAttribute("data-delay") || "0");
      setTimeout(() => {
        typeWriter(nextElement, nextElement?.textContent || "", 0);
      }, delay);
    }
  };

  useEffect(() => {
    // Start background gradient animation
    const bgInterval = setInterval(() => {
      setSkyGradientIndex((prev) => (prev + 1) % skyGradients.length);
    }, 3500);

    // Show stars after initial delay
    setTimeout(() => {
      setIsStarsVisible(true);
    }, 1500);

    // Start typing animation
    setTimeout(() => {
      if (textElementsRef.current[0]) {
        typeWriter(
          textElementsRef.current[0],
          textElementsRef.current[0].textContent || "",
          0
        );
      }
    }, 1500);

    // Mouse movement listener for star parallax
    const handleMouseMove = (ev: MouseEvent) => {
      const scrWidth = window.innerWidth;
      const scrHeight = window.innerHeight;
      const movingVelocity = 9;
      const starsPercentageMovingFowards = 0.97;
      const starsPercentageMovingBackwards = 1;

      const scrMiddle = {
        xDivisorFactor: Math.floor(scrWidth / movingVelocity),
        yDivisorFactor: Math.floor(scrHeight / movingVelocity),
      };

      const starElements = document.querySelectorAll(
        ".star-element"
      ) as NodeListOf<HTMLElement>;
      starElements.forEach((starElement: HTMLElement, index) => {
        const randomMovement = Math.random();
        let forwardOrBackwards = 0;

        if (randomMovement > starsPercentageMovingFowards) {
          forwardOrBackwards = 1;
        } else if (Math.random() > starsPercentageMovingBackwards) {
          forwardOrBackwards = -1;
        }

        if (forwardOrBackwards !== 0) {
          const star = stars[index];
          if (star) {
            const starPosX = star.x;
            const starPosY = star.y;

            const marginLeft =
              forwardOrBackwards *
              Math.floor((ev.x - starPosX / 2) / scrMiddle.xDivisorFactor);
            const marginTop =
              forwardOrBackwards +
              Math.floor((ev.y - starPosY / 2) / scrMiddle.yDivisorFactor);

            starElement.style.marginLeft = marginLeft + "px";
            starElement.style.marginTop = marginTop + "px";
          }
        }
      });
    };

    setTimeout(() => {
      window.addEventListener("mousemove", handleMouseMove);
    }, 1500);

    return () => {
      clearInterval(bgInterval);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    // Generate stars once on mount
    setStars(generateStars());
  }, [setStars]);

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;600&display=swap');

          body {
            font-family: 'Poppins', sans-serif;
            margin: 0;
            overflow-x: hidden;
          }

          @keyframes glow {
            0% { opacity: 0.60 }
            30% { opacity: 0.85 }
            50% { opacity: 0.40 }
            70% { opacity: 0.92 }
            90% { opacity: 0.70 }
          }

          @keyframes changeColorName {
            0% { color: #f93376 }
            14% { color: #7eadff }
            18% { color: #ffe1eb }
            28% { color: #ff93b8 }
            32% { color: #ffe1eb }
            42% { color: #7eadff }
            46% { color: #ffe1eb }
            56% { color: #f371ff }
            60% { color: #ffe1eb }
            70% { color: #fff088 }
            74% { color: #ffe1eb }
            84% { color: #ff8080 }
            100% { color: #f93376 }
          }

          @keyframes animateOpacity {
            from { opacity: 0; visibility: hidden; }
            to { opacity: 1; visibility: visible; }
          }

          .text-my-name {
            animation: changeColorName 151s ease 4s infinite forwards;
          }

          .presentation-text {
            display: none;
          }

          .fadeOpacity1, .fadeOpacity2, .fadeOpacity3 {
            opacity: 1;
          }
        `}
      </style>

      <div className="w-screen h-screen overflow-hidden relative">
        {/* Background layers */}
        <div
          className="absolute w-full h-full"
          style={{ background: skyGradients[skyGradientIndex] }}
        />
        <div
          className="absolute w-full h-full transition-opacity duration-[3500ms] linear"
          style={{ background: skyGradients[skyGradientIndex] }}
        />

        {/* Stars */}
        <div
          ref={sectionStarsRef}
          className={`absolute w-full h-full transition-opacity duration-[1500ms] ease-in ${
            isStarsVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {stars.map((star) => (
            <div
              key={star.id}
              className="star-element absolute rounded-lg transition-all duration-700 ease-out"
              style={{
                left: `${star.x}vw`,
                top: `${star.y}vh`,
                zIndex: star.id,
                padding: "25px",
              }}
              onMouseEnter={(e) => {
                const span = e.currentTarget.querySelector("span");
                if (span) {
                  span.style.animation = "glow 2.5s ease 0s 13 normal forwards";
                }
              }}
            >
              <span
                className="absolute rounded-lg bg-white shadow-lg"
                style={{
                  opacity: star.shine,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  boxShadow: "0px 0px 4px #7eadff",
                  animation: `glow 3.14s ease ${star.animationDelay}s infinite normal forwards`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="absolute w-full h-full flex flex-col items-center justify-center text-white text-5xl font-light z-[1000] text-center">
          <div>
            <div className="w-full h-[130px] text-left">
              <span className="fadeOpacity1 ml-[96px]">
                <span
                  ref={(el) => {
                    if (el) textElementsRef.current[0] = el;
                  }}
                  className="presentation-text"
                  data-delay="1000"
                >
                  Hello,
                </span>
                <span
                  ref={(el) => {
                    if (el) textElementsRef.current[1] = el;
                  }}
                  className="presentation-text"
                  data-delay="1000"
                >
                  &nbsp;I&apos;m
                </span>
              </span>
              <span className="fadeOpacity3 text-my-name font-semibold">
                <span
                  ref={(el) => {
                    if (el) textElementsRef.current[2] = el;
                  }}
                  className="presentation-text"
                  data-delay="300"
                >
                  &nbsp;Murillo Silva.
                </span>
              </span>
              <br />
              <span className="fadeOpacity2">
                <span
                  ref={(el) => {
                    if (el) textElementsRef.current[3] = el;
                  }}
                  className="presentation-text"
                  data-delay="1000"
                >
                  A FullStack software engineer.
                </span>
              </span>
            </div>

            <div className="flex items-center justify-center">
              <button className="flex items-center justify-between gap-2 font-inherit bg-transparent border-2 border-white text-white text-2xl mt-4 pl-6 pr-4 py-2 cursor-pointer rounded font-semibold opacity-0 invisible transition-all duration-300 hover:text-black hover:bg-white hover:shadow-lg animate-[animateOpacity_1.5s_ease_6.9s_forwards] group">
                <span>Find out more</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                  width="24"
                  className="fill-current transition-transform duration-300 group-hover:rotate-90"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MurilloGalaxyPresentation;
