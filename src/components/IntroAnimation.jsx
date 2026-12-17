import { useLayoutEffect, useRef } from "react";
import { CodeIcon } from "./Navbar";

export default function IntroAnimation({
  iconTargetRef,
  wordmarkTargetRef,
  onComplete,
}) {
  const layerRef = useRef(null);
  const iconRef = useRef(null);
  const wordmarkRef = useRef(null);

  useLayoutEffect(() => {
    const layer = layerRef.current;
    const icon = iconRef.current;
    const wordmark = wordmarkRef.current;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const animations = [];
    const originalOverflow = document.body.style.overflow;

    let cancelled = false;
    let completed = false;
    let fontTimer;

    document.body.style.overflow = "hidden";

    function complete() {
      if (cancelled || completed) return;

      completed = true;
      window.clearTimeout(watchdog);
      onComplete();
    }

    function handleMotionChange(event) {
      if (event.matches) complete();
    }

    function animate(element, keyframes, options) {
      const animation = element.animate(keyframes, {
        fill: "both",
        ...options,
      });

      animations.push(animation);
      return animation.finished;
    }

    // Always release the intro if loading or animation fails.
    const watchdog = window.setTimeout(complete, 6000);

    window.addEventListener("resize", complete);
    motionPreference.addEventListener("change", handleMotionChange);

    async function run() {
      try {
        if (
          motionPreference.matches ||
          !iconTargetRef.current ||
          !wordmarkTargetRef.current ||
          typeof icon.animate !== "function"
        ) {
          complete();
          return;
        }

        if (document.fonts) {
          await Promise.race([
            document.fonts.load('700 48px "Orbitron"'),
            new Promise((resolve) => {
              fontTimer = window.setTimeout(resolve, 800);
            }),
          ]);
        }

        if (cancelled || completed) return;

        // Reveal both elements from top to bottom.
        const reveal = [
          {
            clipPath: "inset(0 0 100% 0)",
            opacity: 0,
          },
          {
            clipPath: "inset(0 0 0% 0)",
            opacity: 1,
          },
        ];

        await Promise.all([
          animate(icon, reveal, {
            duration: 750,
            endDelay: 180,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }),
          animate(wordmark, reveal, {
            duration: 750,
            delay: 160,
            endDelay: 180,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }),
        ]);

        if (cancelled || completed) return;

        // Measure everything before changing the layout.
        const moves = [
          {
            element: icon,
            start: icon.getBoundingClientRect(),
            end: iconTargetRef.current.getBoundingClientRect(),
          },
          {
            element: wordmark,
            start: wordmark.getBoundingClientRect(),
            end: wordmarkTargetRef.current.getBoundingClientRect(),
          },
        ];

        for (const { element, start } of moves) {
          Object.assign(element.style, {
            position: "fixed",
            left: `${start.left}px`,
            top: `${start.top}px`,
            width: `${start.width}px`,
            height: `${start.height}px`,
            margin: "0",
            transformOrigin: "top left",
          });
        }

        layer.classList.add("is-docking");

        // Move the icon to the center and KALOY to the left.
        await Promise.all(
          moves.map(({ element, start, end }) =>
            animate(
              element,
              [
                {
                  transform: "translate(0, 0) scale(1, 1)",
                },
                {
                  transform: `
                    translate(
                      ${end.left - start.left}px,
                      ${end.top - start.top}px
                    )
                    scale(
                      ${end.width / start.width},
                      ${end.height / start.height}
                    )
                  `,
                },
              ],
              {
                duration: 1100,
                easing: "cubic-bezier(0.76, 0, 0.24, 1)",
              }
            )
          )
        );

        complete();
      } catch {
        // Cancellation during StrictMode cleanup is expected.
        if (!cancelled) complete();
      }
    }

    void run();

    return () => {
      cancelled = true;

      window.clearTimeout(watchdog);
      window.clearTimeout(fontTimer);

      window.removeEventListener("resize", complete);
      motionPreference.removeEventListener("change", handleMotionChange);

      animations.forEach((animation) => animation.cancel());

      document.body.style.overflow = originalOverflow;
    };
  }, [iconTargetRef, wordmarkTargetRef, onComplete]);

  return (
    <div className="intro-layer" ref={layerRef} aria-hidden="true">
      <div className="intro-stage">
        <div className="intro-icon intro-piece" ref={iconRef}>
          <CodeIcon />
        </div>

        <div className="intro-wordmark intro-piece" ref={wordmarkRef}>
          KALOY
        </div>
      </div>
    </div>
  );
}