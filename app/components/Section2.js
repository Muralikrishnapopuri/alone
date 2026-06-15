"use client";

import { useEffect, useRef } from "react";
import styles from "./Section2.module.css";

const TIMELINE_QUOTES = [
  "You discover yourself when the noise disappears.",
  "Peace begins where the need for approval ends.",
  "The strongest trees grow through the harshest storms.",
  "A lonely road often leads to beautiful destinations.",
  "Healing happens quietly.",
  "Learn to enjoy your own company, and you'll never truly be alone.",
  "The heart heals one silent moment at a time.",
  "Every sunrise is proof that darkness never lasts forever.",
];

function splitCharsHelper(el, charClass) {
  if (!el) return [];
  const text = el.textContent;
  el.innerHTML = "";
  text.split("").forEach((ch) => {
    const span = document.createElement("span");
    span.className = charClass;
    span.textContent = ch === " " ? "\u00A0" : ch;
    el.appendChild(span);
  });
  return el.querySelectorAll(`.${charClass}`);
}

export default function Section2() {
  const titleRef = useRef(null);
  const finalQuoteRef = useRef(null);

  useEffect(() => {
    let gsapMod, ScrollTrigger, ctx;

    async function animate() {
      gsapMod = (await import("gsap")).default;
      const STMod = await import("gsap/ScrollTrigger");
      ScrollTrigger = STMod.ScrollTrigger;
      gsapMod.registerPlugin(ScrollTrigger);

      const titleChars = splitCharsHelper(titleRef.current, styles.char);
      const fqChars = splitCharsHelper(finalQuoteRef.current, styles.char);

      ctx = gsapMod.context(() => {
        /* Title char reveal on scroll */
        gsapMod.from(titleChars, {
          y: 80,
          opacity: 0,
          rotateX: 90,
          duration: 0.6,
          stagger: 0.03,
          ease: "back.out(1.2)",
          scrollTrigger: { trigger: "#section2", start: "top 80%" },
        });

        gsapMod.to(titleRef.current, {
          backgroundPosition: "100% 50%",
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        /* Subtitle */
        gsapMod.from(`.${styles.subtitle}`, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: `.${styles.subtitle}`, start: "top 85%" },
        });

        /* Bento cards */
        gsapMod.from(`.${styles.bentoCard}`, {
          y: 60,
          opacity: 0,
          scale: 0.95,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: `.${styles.bentoGrid}`, start: "top 80%" },
        });

        /* Timeline items */
        document.querySelectorAll(`.${styles.qtItem}`).forEach((item, i) => {
          gsapMod.from(item, {
            opacity: 0,
            x: i % 2 === 0 ? -30 : 30,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 88%" },
          });
        });

        /* Timeline connector line */
        gsapMod.from(`.${styles.qtLine}`, {
          scaleY: 0,
          scrollTrigger: {
            trigger: `.${styles.quoteTimeline}`,
            start: "top 80%",
            end: "bottom 60%",
            scrub: 1,
          },
        });

        /* Final message — blur to sharp */
        gsapMod.from(`.${styles.finalMessage}`, {
          opacity: 0,
          filter: "blur(8px)",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: `.${styles.finalMessage}`,
            start: "top 85%",
          },
        });

        /* Final quote char reveal */
        gsapMod.from(fqChars, {
          y: 60,
          opacity: 0,
          rotateX: 90,
          duration: 0.5,
          stagger: 0.02,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: `.${styles.finalQuote}`,
            start: "top 85%",
          },
        });

        gsapMod.to(finalQuoteRef.current, {
          backgroundPosition: "100% 50%",
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }

    animate();
    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section id="section2" className={styles.section}>
      <div className={styles.glow} />
      <div className={styles.content}>
        <h2 className={styles.title} ref={titleRef}>
          Being Alone Can Become Your Greatest Strength.
        </h2>
        <p className={styles.subtitle}>
          Solitude is different from loneliness. Loneliness asks what is missing.
          Solitude helps us discover what has always been within us.
        </p>

        {/* Bento Grid */}
        <div className={styles.bentoGrid}>
          <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
            <h3>Healing</h3>
            <p>
              Healing does not happen overnight. It happens through small
              moments. Watching the sunrise, reading a good book, taking a long
              walk, listening to rain, forgiving yourself for old mistakes, and
              believing that tomorrow can be better than today.
            </p>
          </div>
          <div className={styles.bentoCard}>
            <blockquote>
              One day, the pain that felt unbearable becomes the lesson that made
              you stronger.
            </blockquote>
          </div>
          <div className={styles.bentoCard}>
            <blockquote>
              You discover yourself when the noise disappears.
            </blockquote>
          </div>
          <div className={`${styles.bentoCard} ${styles.bentoLarge}`}>
            <p>
              Every lonely chapter eventually becomes part of a larger story.
              There comes a moment when we stop chasing people who choose to
              leave and start appreciating the quiet moments that stay. Solitude
              teaches patience, resilience, and self-love.
            </p>
          </div>
        </div>

        {/* Quote Timeline */}
        <div className={styles.timelineWrapper}>
          <div className={styles.quoteTimeline}>
            <div className={styles.qtLine} />
            {TIMELINE_QUOTES.map((q, i) => (
              <div key={i} className={styles.qtItem}>
                <div className={styles.qtDot} />
                <span className={styles.qtText}>{q}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Final Message */}
        <div className={styles.finalMessage}>
          Life is a journey of meetings and goodbyes, victories and losses,
          noise and silence. If loneliness has found its way into your story,
          remember that it is only one chapter. The people you haven&apos;t met,
          the places you haven&apos;t seen, and the happiness you haven&apos;t
          experienced are still waiting ahead.
        </div>

        <div className={styles.finalQuote} ref={finalQuoteRef}>
          You may walk alone today, but every step forward is leading you toward
          a brighter tomorrow.
        </div>
      </div>
    </section>
  );
}
