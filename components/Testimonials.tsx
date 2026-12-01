"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useLanguage } from "@/components/LanguageProvider";
import { SectionEyebrow } from "@/components/SectionEyebrow";

const rotationInterval = 7000;
const controlClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-cyan-300/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

export function Testimonials() {
  const { t } = useLanguage();
  const copy = t.testimonials;
  const { items, carousel } = copy;
  const viewportRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(viewportRef, { amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState<boolean | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const rotationEnabled = autoplay ?? !prefersReducedMotion;
  const isRotating = rotationEnabled && isInView && !isHovered && !hasFocus;

  useEffect(() => {
    if (!isRotating || items.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % items.length);
    }, rotationInterval);

    return () => window.clearInterval(timer);
  }, [isRotating, items.length]);

  function step(direction: number) {
    setAutoplay(false);
    setActiveIndex((index) => (index + direction + items.length) % items.length);
  }

  return (
    <section
      id="testemunhos"
      aria-labelledby="testimonials-title"
      className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <SectionEyebrow icon={Star} variant="dark">
            {copy.eyebrow}
          </SectionEyebrow>
          <h2
            id="testimonials-title"
            className="max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl"
          >
            {copy.title}
          </h2>
        </div>

        <div
          ref={viewportRef}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setIsHovered(true);
          }}
          onPointerLeave={() => setIsHovered(false)}
          onFocusCapture={(event) => {
            setHasFocus(event.target.matches(":focus-visible"));
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHasFocus(false);
            }
          }}
        >
          <div
            id="testimonial-slides"
            className="grid"
            aria-live={isRotating ? "off" : "polite"}
          >
            {items.map((testimonial, index) => {
              const isActive = index === activeIndex;

              return (
                <article
                  key={testimonial.id}
                  aria-hidden={!isActive}
                  className={[
                    "col-start-1 row-start-1 flex min-h-56 min-w-0 flex-col justify-between rounded-[8px] border border-white/10 bg-white/[0.045] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[opacity,visibility] duration-300 motion-reduce:transition-none",
                    isActive ? "visible opacity-100" : "invisible pointer-events-none opacity-0",
                  ].join(" ")}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <Quote
                        aria-hidden="true"
                        size={28}
                        strokeWidth={1.6}
                        className="text-cyan-300"
                      />
                      {testimonial.exampleLabel ? (
                        <span className="rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1 text-sm font-semibold text-amber-200">
                          {testimonial.exampleLabel}
                        </span>
                      ) : testimonial.showRating !== false ? (
                        <div
                          className="flex gap-1 text-cyan-300"
                          aria-label={copy.ratingAria}
                        >
                          {Array.from({ length: 5 }, (_, starIndex) => (
                            <Star
                              key={starIndex}
                              aria-hidden="true"
                              size={15}
                              strokeWidth={1.7}
                              className="fill-current"
                            />
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <p className="mt-5 text-base leading-7 text-slate-100">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-5 border-t border-white/10 pt-4">
                    <p className="font-semibold tracking-tight text-white">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      {testimonial.location}
                    </p>
                  </footer>
                </article>
              );
            })}
          </div>

          {items.length > 1 ? (
            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="text-sm tabular-nums text-slate-400" aria-hidden="true">
                {activeIndex + 1} / {items.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={controlClass}
                  aria-controls="testimonial-slides"
                  aria-label={rotationEnabled ? carousel.pause : carousel.play}
                  onClick={() => {
                    setAutoplay(!rotationEnabled);
                    if (!rotationEnabled) setHasFocus(false);
                  }}
                >
                  {rotationEnabled ? (
                    <Pause size={17} aria-hidden="true" />
                  ) : (
                    <Play size={17} aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className={controlClass}
                  aria-controls="testimonial-slides"
                  aria-label={carousel.previous}
                  onClick={() => step(-1)}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={controlClass}
                  aria-controls="testimonial-slides"
                  aria-label={carousel.next}
                  onClick={() => step(1)}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
