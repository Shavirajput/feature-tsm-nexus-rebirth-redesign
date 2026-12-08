import React, { useEffect, useRef, useState } from "react";
import { Rise } from "@/components/brand/ui";
import { TOTAL_PARAMS } from "@/data/guide";

export default function DiagnosticConsoleSection() {
  const consoleRef = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const node = consoleRef.current;
    if (!node || typeof window === "undefined") return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return undefined;
    }

    let frameId = 0;
    let observer = null;
    let started = false;

    const runAnimation = () => {
      if (started) return;
      started = true;
      let startTime;
      const tick = (timestamp) => {
        if (startTime === undefined) startTime = timestamp;
        const t = Math.min((timestamp - startTime) / 1400, 1);
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) {
          frameId = window.requestAnimationFrame(tick);
        }
      };
      frameId = window.requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      setProgress(0);
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            observer.disconnect();
            runAnimation();
          }
        },
        { threshold: 0.2 },
      );
      observer.observe(node);
    }

    return () => {
      if (observer) observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const frictionScore = (72.4 * progress).toFixed(1);
  const leakRate = (-3.42 * progress).toFixed(2);
  const estimatedLeak = Math.round(142800 * progress).toLocaleString("en-US");
  const activeNodes = Math.round(TOTAL_PARAMS * progress);

  return (
    <div className="rb-console-band" data-testid="home-diagnostic-band">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Rise delay={120}>
          <section
            ref={consoleRef}
            className="home-diagnostic-console mx-auto max-w-[1180px] text-left"
            data-testid="home-diagnostic-console"
            aria-label="Illustrative diagnostic console preview, not live audit data"
          >
            <header className="diagnostic-console-header">
              <div className="diagnostic-console-brand">
                <span className="diagnostic-console-lights" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>DIAGNOSTIC_SYS_v4.2 // TELEMETRY CONSOLE</span>
                <span className="diagnostic-preview-tag">Illustrative preview</span>
              </div>
              <div className="diagnostic-console-status">
                <span className="diagnostic-live-badge">STATUS: PREVIEW MODE</span>
                <span>
                  {activeNodes}/{TOTAL_PARAMS} NODES ACTIVE
                </span>
              </div>
            </header>

            <div className="diagnostic-metrics">
              <article className="diagnostic-metric">
                <div className="diagnostic-metric-topline">
                  <span>UNSEEN FRICTION SCORE</span>
                  <span className="diagnostic-critical">CRITICAL</span>
                </div>
                <div className="diagnostic-metric-value">
                  {frictionScore}
                  <span>/100</span>
                </div>
                <div
                  className="diagnostic-meter diagnostic-meter-risk"
                  role="progressbar"
                  aria-label="Unseen friction score"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Number(frictionScore)}
                >
                  <span style={{ width: `${(72.4 * progress).toFixed(2)}%` }} />
                </div>
              </article>

              <article className="diagnostic-metric">
                <div className="diagnostic-metric-topline">
                  <span>LEAK CONVERSION RATE</span>
                  <span className="diagnostic-cyan">{leakRate}%</span>
                </div>
                <div className="diagnostic-metric-value">
                  <span className="diagnostic-amount">${estimatedLeak}</span>
                  <span className="diagnostic-period">/mo</span>
                  <span className="diagnostic-estimate-label">estimated</span>
                </div>
                <div
                  className="diagnostic-meter diagnostic-meter-flow"
                  role="progressbar"
                  aria-label="Leak conversion rate indicator"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Number((64 * progress).toFixed(1))}
                >
                  <span style={{ width: `${(64 * progress).toFixed(2)}%` }} />
                </div>
              </article>

              <article className="diagnostic-metric">
                <div className="diagnostic-metric-topline">
                  <span>PARAMETER INTEGRITY</span>
                  <span className="diagnostic-green">INDEXED</span>
                </div>
                <div className="diagnostic-metric-value">
                  {activeNodes}
                  <span>/{TOTAL_PARAMS} parameters</span>
                </div>
                <div
                  className="diagnostic-meter diagnostic-meter-complete"
                  role="progressbar"
                  aria-label="Parameter integrity"
                  aria-valuemin={0}
                  aria-valuemax={TOTAL_PARAMS}
                  aria-valuenow={activeNodes}
                >
                  <span style={{ width: `${(100 * progress).toFixed(2)}%` }} />
                </div>
              </article>
            </div>

            <div className="diagnostic-traffic-panel">
              <div className="diagnostic-traffic-copy">
                <div className="diagnostic-traffic-label">LIVE TRAFFIC DIAGNOSTIC</div>
                <p>
                  Evaluating multi-funnel intent fidelity across 14 discrete touchpoints. Top
                  detected friction: <strong>Checkout Trust Disparity (#02).</strong>
                </p>
              </div>
              <div className="diagnostic-signals" aria-label="Illustrative diagnostic indicators">
                <span>
                  <i className="signal-cyan" />
                  Clarity: 88%
                </span>
                <span>
                  <i className="signal-violet" />
                  Friction: 34%
                </span>
                <span>
                  <i className="signal-pink" />
                  Economics: 61%
                </span>
              </div>
            </div>
          </section>
        </Rise>
      </div>
    </div>
  );
}
