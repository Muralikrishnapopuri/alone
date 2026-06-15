"use client";

import { useEffect, useRef } from "react";
import ParticleCanvas from "./ParticleCanvas";
import styles from "./Section1.module.css";

const QUOTES = [
  "Loneliness is the sound of a heart waiting to be understood.",
  "Some people smile because explaining their pain would take too long.",
  "Silence carries stories that words cannot tell.",
  "The moon shines alone, yet it lights the entire sky.",
  "Being forgotten hurts more than being alone.",
  "The deepest conversations often happen inside our own minds.",
  "Not every lonely soul is looking for company; some are looking for peace.",
];

const ACCENT_CYCLE = ["accent1", "accent2", "accent3"];

const MESSAGES = [
  { initials: "AK", text: "i didn't know silence could be so loud...", av: 1 },
  { initials: "SR", text: "thought i was the only one", av: 2 },
  { initials: "MJ", text: "reading this at 2am, crying", av: 3 },
  { initials: "LW", text: "finally something that gets it", av: 4 },
  { initials: "DP", text: "the moon line broke me", av: 5 },
];

const USERS = [
  { initials: "AK", av: 1 },
  { initials: "SR", av: 2 },
  { initials: "MJ", av: 3 },
  { initials: "LW", av: 4 },
  { initials: "DP", av: 5 },
  { initials: "RN", av: 1 },
];

export default function Section1() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    let gsapMod, ScrollTrigger, ctx;

    async function animate() {
      gsapMod = (await import("gsap")).default;
      const STMod = await import("gsap/ScrollTrigger");
      ScrollTrigger = STMod.ScrollTrigger;
      gsapMod.registerPlugin(ScrollTrigger);

      /* Split title into char spans */
      const titleEl = titleRef.current;
      if (!titleEl) return;
      const text = titleEl.textContent;
      titleEl.innerHTML = "";
      text.split("").forEach((ch) => {
        const span = document.createElement("span");
        span.className = styles.char;
        span.textContent = ch === " " ? "\u00A0" : ch;
        titleEl.appendChild(span);
      });
      const chars = titleEl.querySelectorAll(`.${styles.char}`);

      ctx = gsapMod.context(() => {
        const tl = gsapMod.timeline({ defaults: { ease: "power3.out" } });

        /* 0.0s — Canvas fade in */
        tl.to("#particles-canvas", { opacity: 1, duration: 1.5 }, 0);

        /* 0.3s — Quote cards */
        tl.from(`.${styles.quoteCard}`, {
          x: -120,
          opacity: 0,
          rotateZ: -8,
          duration: 0.8,
          stagger: 0.12,
        }, 0.3);

        /* 0.6s — Title chars */
        tl.from(chars, {
          y: 80,
          opacity: 0,
          rotateX: 90,
          duration: 0.6,
          stagger: 0.03,
          ease: "back.out(1.2)",
        }, 0.6);

        /* Gradient animation */
        tl.to(titleEl, {
          backgroundPosition: "100% 50%",
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        }, "+=0");

        /* 1.2s — Subtitle */
        tl.from(`.${styles.subtitle}`, {
          y: 30, opacity: 0, duration: 0.8, ease: "power2.out",
        }, 1.2);

        /* 1.5s — Divider */
        tl.from(`.${styles.divider}`, {
          scaleX: 0, duration: 0.6, ease: "power2.out",
        }, 1.5);

        /* 1.8s — Paragraphs */
        tl.from(`.${styles.paragraph}`, {
          y: 40, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power2.out",
        }, 1.8);

        /* 2.0s — Messages widget */
        tl.from(`.${styles.messagesWidget}`, {
          x: 80, opacity: 0, duration: 0.8, ease: "power3.out",
        }, 2.0);

        tl.from(`.${styles.msgBubble}`, {
          y: 20, opacity: 0, duration: 0.4, stagger: 0.1,
        }, 2.3);

        /* 2.5s — Active user avatars */
        tl.from(`.${styles.auCircle}`, {
          scale: 0, opacity: 0, duration: 0.4, stagger: 0.05, ease: "back.out(2)",
        }, 2.5);

        /* Ongoing — Floating quote cards */
        document.querySelectorAll(`.${styles.quoteCard}`).forEach((card, i) => {
          gsapMod.to(card, {
            y: "+=8",
            duration: 3 + i * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.2,
          });
        });

        /* Ongoing — Glow blobs */
        gsapMod.to(`.${styles.glowBlob}`, {
          scale: 1.15,
          opacity: 0.35,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        /* Typing dots */
        gsapMod.to(`.${styles.typingDot}`, {
          y: -4,
          duration: 0.4,
          repeat: -1,
          yoyo: true,
          stagger: 0.15,
          ease: "sine.inOut",
        });

        /* Mouse parallax */
        const section = sectionRef.current;
        if (section) {
          const cardEls = section.querySelectorAll(`.${styles.quoteCard}`);
          const blobEls = section.querySelectorAll(`.${styles.glowBlob}`);

          const cardsXQ = [], cardsYQ = [];
          cardEls.forEach(() => {
            cardsXQ.push(gsapMod.quickTo(null, "x", { duration: 0.6, ease: "power1.out" }));
            cardsYQ.push(gsapMod.quickTo(null, "y", { duration: 0.6, ease: "power1.out" }));
          });

          /* Rebuild quickTo with actual elements */
          const cX = [], cY = [];
          cardEls.forEach((c) => {
            cX.push(gsapMod.quickTo(c, "x", { duration: 0.6, ease: "power1.out" }));
            cY.push(gsapMod.quickTo(c, "y", { duration: 0.6, ease: "power1.out" }));
          });

          const bX = [], bY = [];
          blobEls.forEach((b) => {
            bX.push(gsapMod.quickTo(b, "x", { duration: 1, ease: "power1.out" }));
            bY.push(gsapMod.quickTo(b, "y", { duration: 1, ease: "power1.out" }));
          });

          const tX = gsapMod.quickTo(titleEl, "x", { duration: 0.6, ease: "power1.out" });

          section.addEventListener("mousemove", (e) => {
            const rect = section.getBoundingClientRect();
            const mx = e.clientX - rect.left - rect.width / 2;
            const my = e.clientY - rect.top - rect.height / 2;

            cardEls.forEach((_, i) => {
              const mult = 0.015 + i * 0.003;
              cX[i](mx * mult);
              cY[i](my * mult * 0.5);
            });

            blobEls.forEach((_, i) => {
              bX[i](mx * 0.005);
              bY[i](my * 0.005);
            });

            tX(mx * 0.005);
          });
        }
      });
    }

    animate();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section id="section1" className={styles.section} ref={sectionRef}>
      {/* Glow Blobs */}
      <div className={`${styles.glowBlob} ${styles.glowBlob1}`} />
      <div className={`${styles.glowBlob} ${styles.glowBlob2}`} />

      {/* Three.js Particles */}
      <ParticleCanvas />

      {/* Content Grid */}
      <div className={styles.content}>
        {/* LEFT — Quote Cards */}
        <div className={styles.quoteCards}>
          {QUOTES.map((q, i) => (
            <div
              key={i}
              className={`${styles.quoteCard} ${styles[ACCENT_CYCLE[i % 3]]}`}
            >
              {q}
            </div>
          ))}
        </div>

        {/* CENTER — Title, Subtitle, Paragraphs */}
        <div className={styles.center}>
          <h1 className={styles.title} ref={titleRef}>
            Sometimes, the Loudest Cry Is Complete Silence.
          </h1>
          <div className={styles.divider} />
          <p className={styles.subtitle}>
            Loneliness is not simply being alone. It is the quiet ache of wanting
            to be understood while standing in a crowd. It visits everyone at
            different moments in life, reminding us that even the strongest
            hearts carry hidden emotions.
          </p>
          <div className={styles.paragraphs}>
            <p className={styles.paragraph}>
              There are days when the world feels distant, conversations feel
              empty, and smiles become difficult to explain. Loneliness does not
              always come from having no one around. Sometimes it comes from
              feeling unseen, unheard, and misunderstood.
            </p>
            <p className={styles.paragraph}>
              People hide loneliness behind busy schedules, laughter, endless
              scrolling, and crowded rooms. Yet when the day ends and silence
              arrives, thoughts become louder than words. Memories return,
              regrets surface, and unanswered questions fill the empty spaces.
            </p>
            <p className={styles.paragraph}>
              The truth is that loneliness is one of the few emotions shared by
              almost everyone. It touches young and old, dreamers and achievers,
              the outgoing and the quiet. It reminds us that the human heart
              naturally seeks connection.
            </p>
          </div>
        </div>

        {/* RIGHT — Messages Widget */}
        <div className={styles.messagesWidget}>
          <div className={styles.mwHeader}>
            <div className={styles.mwDot} />
            <span>24 people here right now</span>
          </div>

          {MESSAGES.map((msg, i) => (
            <div key={i} className={styles.msgBubble}>
              <div className={`${styles.msgAvatar} ${styles[`av${msg.av}`]}`}>
                {msg.initials}
              </div>
              <div className={styles.msgText}>{msg.text}</div>
            </div>
          ))}

          {/* Typing indicator */}
          <div className={`${styles.msgBubble} ${styles.typingBubble}`}>
            <div className={`${styles.msgAvatar} ${styles.av2}`}>...</div>
            <div className={styles.msgText}>
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
              <span className={styles.typingDot} />
            </div>
          </div>

          {/* Active Users */}
          <div className={styles.activeUsers}>
            {USERS.map((u, i) => (
              <div
                key={i}
                className={`${styles.auCircle} ${styles[`av${u.av}`]}`}
              >
                {u.initials}
              </div>
            ))}
            <span className={styles.auText}>+18 others</span>
          </div>
        </div>
      </div>
    </section>
  );
}
