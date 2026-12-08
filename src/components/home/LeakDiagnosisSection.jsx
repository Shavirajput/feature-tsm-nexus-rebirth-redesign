import React, { useCallback, useEffect, useRef, useState } from "react";

const TICK_COUNT = 12;

export default function LeakDiagnosisSection({ leaks }) {
  const sectionRef = useRef(null);
  const detailRef = useRef(null);
  const choiceRefs = useRef([]);
  const nameRefs = useRef([]);
  const activeRef = useRef(0);
  const swapIdRef = useRef(0);
  const manualLockUntilRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedBody, setDisplayedBody] = useState(leaks[0]?.body || "");
  const [isChanging, setIsChanging] = useState(false);

  const getAlignY = useCallback(() => {
    if (typeof window === "undefined") return 240;
    if (window.innerWidth <= 520) {
      const detailRect = detailRef.current?.getBoundingClientRect();
      const stickyBottom = detailRect ? Math.max(detailRect.bottom, 180) : 200;
      return Math.min(window.innerHeight * 0.45, stickyBottom + 24);
    }
    return window.innerHeight * 0.28;
  }, []);

  const selectLeak = useCallback(
    (nextIndex) => {
      if (
        !Number.isInteger(nextIndex) ||
        nextIndex < 0 ||
        nextIndex >= leaks.length ||
        nextIndex === activeRef.current
      ) {
        return;
      }

      activeRef.current = nextIndex;
      setActiveIndex(nextIndex);

      const nextBody = leaks[nextIndex]?.body || "";
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setDisplayedBody(nextBody);
        setIsChanging(false);
        return;
      }

      const swapId = ++swapIdRef.current;
      setIsChanging(true);

      window.requestAnimationFrame(() => {
        if (swapIdRef.current !== swapId) return;
        setDisplayedBody(nextBody);
        window.requestAnimationFrame(() => {
          if (swapIdRef.current === swapId) {
            setIsChanging(false);
          }
        });
      });
    },
    [leaks],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrollFrame = 0;

    const updateOnScroll = () => {
      scrollFrame = 0;
      const alignY = getAlignY();

      if (Date.now() >= manualLockUntilRef.current) {
        let closestIndex = activeRef.current;
        let closestDist = Number.POSITIVE_INFINITY;

        choiceRefs.current.forEach((node, idx) => {
          if (!node) return;
          const dist = Math.abs(node.getBoundingClientRect().top - alignY);
          if (dist < closestDist) {
            closestDist = dist;
            closestIndex = idx;
          }
        });

        selectLeak(closestIndex);
      }

      const disableShift = window.innerWidth <= 520 || motionQuery.matches;
      nameRefs.current.forEach((titleNode) => {
        if (!titleNode) return;
        if (disableShift) {
          titleNode.style.setProperty("--title-shift", "0px");
          return;
        }
        const top = titleNode.getBoundingClientRect().top;
        const distance = Math.max(0, (top - alignY) / (window.innerHeight || 1));
        const shift = Math.min(28, 72 * distance * distance * distance);
        titleNode.style.setProperty("--title-shift", `${shift}vw`);
      });
    };

    const handleScroll = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [getAlignY, selectLeak]);

  const handleChoiceClick = (index) => {
    manualLockUntilRef.current = Date.now() + 850;
    selectLeak(index);
    const choiceNode = choiceRefs.current[index];
    if (choiceNode && typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const targetTop =
        window.scrollY + choiceNode.getBoundingClientRect().top - getAlignY();
      window.scrollTo({
        top: Math.max(0, Math.round(targetTop)),
        behavior: reduced ? "auto" : "smooth",
      });
    }
  };

  const activeTick = Math.floor((activeIndex * TICK_COUNT) / Math.max(1, leaks.length));

  return (
    <section
      ref={sectionRef}
      id="leaks"
      className="rb-section rb-leaks"
      data-testid="home-leaks-section"
    >
      <div className="rb-wrap">
        <div className="rb-s-head">
          <span className="rb-mono">01 — Diagnosis · where revenue leaks</span>
          <h2 className="rb-h2">
            Six leaks we see
            <br />
            again and again.
          </h2>
          <p className="rb-side">
            None of them look broken. All of them cost money. Revenue enters the top of your
            funnel — and drips out through cracks nobody is watching.
          </p>
        </div>

        <div className="rb-leak-story">
          <div
            className="rb-leak-list"
            role="group"
            aria-label="Common website revenue leaks"
          >
            {leaks.map((leak, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={leak.n}
                  ref={(el) => {
                    choiceRefs.current[index] = el;
                  }}
                  type="button"
                  className="rb-leak-choice"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => handleChoiceClick(index)}
                >
                  <span className="rb-leak-dash" aria-hidden="true" />
                  <span className="rb-leak-number">{index + 1}</span>
                  <span
                    ref={(el) => {
                      nameRefs.current[index] = el;
                    }}
                    className="rb-leak-name"
                  >
                    {leak.title}
                  </span>
                </button>
              );
            })}
          </div>

          <aside ref={detailRef} className="rb-leak-detail" aria-label="Selected revenue leak details">
            <div className="rb-leak-ticks" aria-hidden="true">
              {Array.from({ length: TICK_COUNT }, (_, tickIdx) => (
                <i
                  key={tickIdx}
                  className={tickIdx === activeTick ? "is-active" : undefined}
                />
              ))}
            </div>
            <span className="rb-mono">
              LEAK / {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <p
              className={`rb-leak-desc${isChanging ? " is-changing" : ""}`}
              aria-live="polite"
            >
              {displayedBody}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
