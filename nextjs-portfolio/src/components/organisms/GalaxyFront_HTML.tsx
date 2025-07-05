"use client";
import { useEffect, useRef } from "react";

export default function LandingPageContent() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadHtmlContent = async () => {
      try {
        const response = await fetch("/galaxy-front.html");
        const htmlContent = await response.text();

        if (containerRef.current) {
          containerRef.current.innerHTML = htmlContent;

          // Execute scripts after HTML is loaded
          const scripts = containerRef.current.querySelectorAll("script");
          scripts.forEach((script) => {
            const newScript = document.createElement("script");
            newScript.textContent = script.textContent || "";
            document.body.appendChild(newScript);
          });
        }
      } catch (error) {
        console.error("Failed to load landing.html:", error);
      }
    };

    loadHtmlContent();
  }, []);

  return (
    <section
      id="murilloves-galaxy"
      ref={containerRef}
      className="w-full min-h-screen"
    />
  );
}
