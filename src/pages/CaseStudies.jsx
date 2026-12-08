import React from "react";
import { Link } from "react-router-dom";
import BrandLayout from "@/components/brand/BrandLayout";
import { Eyebrow } from "@/components/brand/ui";
import { CASE_STUDIES } from "@/data/caseStudies";
import "./CaseStudies.css";

export default function CaseStudies() {
  return (
    <BrandLayout>
      <div className="case-studies-page">
        <section className="case-studies-hero border-b border-white/[0.08]">
          <div className="mx-auto max-w-[1080px] px-5 py-16 sm:px-8 md:py-24">
            <Eyebrow>Illustrative examples</Eyebrow>
            <h1 className="mt-6 max-w-[16ch] font-display text-4xl font-semibold leading-[1.04] text-white sm:text-5xl md:text-6xl">
              Where the revenue journey loses momentum.
            </h1>
            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-white/65 md:text-lg">
              These fictional examples show how a structured website diagnostic
              can turn customer friction into a focused improvement plan.
            </p>
            <p className="case-studies-disclaimer mt-8 max-w-[68ch]">
              These are dummy case studies created for layout demonstration. The
              companies, findings, and takeaways are fictional; they do not
              represent client engagements or measured results.
            </p>
          </div>
        </section>

        <section
          className="mx-auto max-w-[1080px] space-y-6 px-5 py-12 sm:px-8 md:space-y-8 md:py-16"
          aria-label="Illustrative case studies"
        >
          {CASE_STUDIES.map((study, index) => (
            <article
              id={study.id}
              key={study.id}
              className="case-study-card scroll-mt-28"
              style={{ "--case-study-accent": study.accent }}
            >
              <header className="case-study-card-header">
                <span className="case-study-number">
                  ILLUSTRATIVE CASE / {String(index + 1).padStart(2, "0")}
                </span>
                <span className="case-study-industry">{study.industry}</span>
              </header>

              <div className="case-study-card-body">
                <div className="case-study-brand">
                  <span className="case-study-brand-mark" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <h2>{study.name}</h2>
                </div>
                <div className="case-study-content">
                  <div className="case-study-context">
                    <div className="case-study-label">The challenge</div>
                    <p>{study.challenge}</p>
                    <div className="case-study-label">Diagnostic observation</div>
                    <p>{study.finding}</p>
                  </div>
                  <div className="case-study-focus">
                    <div className="case-study-label">Illustrative focus areas</div>
                    <ul>
                      {study.focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="case-study-takeaway">{study.takeaway}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="border-t border-white/[0.08]">
          <div className="mx-auto flex max-w-[1080px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between md:py-16">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40">
                Your website is its own system
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                Find out where your journey leaks.
              </h2>
            </div>
            <Link to="/apply" className="brand-btn inline-flex w-fit items-center gap-2 rounded-[6px] px-5 py-3 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">
              Apply for an audit <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </BrandLayout>
  );
}
