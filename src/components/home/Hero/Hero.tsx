"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";
import { TLink } from "@/components/layout/Transition";
import { getProduct } from "@/data/products";
import styles from "./Hero.module.scss";

// Normalised upper edge of each photograph. The same image appears in
// front of the masthead only where the laces and heel cross its baseline.
const covers = [
  {
    slug: "classico-moro",
    edge: "38% 54%,41% 46%,43% 42%,47.5% 31%,48.4% 29.6%,49.5% 27.7%,50.4% 28%,51.7% 26.7%,53% 27%,56.5% 31.4%,58% 31%,60% 30%,63% 27.5%,66% 24.8%,68% 23%,69.8% 21.8%,70.6% 21.8%,71.5% 22.4%,72.5% 25%,74.2% 30%,75.6% 36%,76% 43%,78% 55%",
  },
  {
    slug: "caiman-moro",
    edge: "38% 54%,42% 42%,46% 32%,48% 29.5%,49.4% 29.4%,50.6% 27.5%,51.5% 27.8%,54.4% 31.6%,57% 31.4%,60% 30.1%,63% 27.8%,68.8% 22%,70.2% 21.1%,71.2% 21.1%,72% 22%,74% 27.5%,75.8% 34%,76.5% 42%,78% 55%",
  },
  {
    slug: "apron-blu",
    edge: "38% 54%,41% 46%,44% 41%,47% 33%,49% 29.6%,50% 28%,51% 28.8%,52% 27.7%,53% 28%,55.6% 31%,57% 31%,60% 29.9%,63% 27.6%,68% 22.5%,69.4% 21.4%,70.8% 20.8%,71.8% 21.3%,73.5% 25.6%,75.6% 33%,76.2% 42%,78% 55%",
  },
];

function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      width="32"
      height="22"
      viewBox="0 0 32 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      style={{ transform: "rotate(" + angle + "deg)" }}
      aria-hidden
    >
      <path d="M1 11h29M21 2l9 9-9 9" />
    </svg>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const hero = useRef<HTMLElement>(null);
  const start = useRef([0, 0]);
  const model = getProduct(covers[index]!.slug)!;
  const move = (step: number) => setIndex((i) => (i + step + covers.length) % covers.length);

  useIsoLayoutEffect(() => {
    const el = hero.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { "--zoom": 1, "--lift": "0%" },
        {
          "--zoom": 1.16,
          "--lift": "10%",
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        },
      );
      gsap.to("h1", {
        yPercent: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "60% top", scrub: true },
      });
    }, el);
    const pointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--dx", (e.clientX / window.innerWidth - 0.5) * 16 + "px");
      el.style.setProperty("--dy", (e.clientY / window.innerHeight - 0.5) * 10 + "px");
    };
    el.addEventListener("pointermove", pointer);
    return () => {
      ctx.revert();
      el.removeEventListener("pointermove", pointer);
    };
  }, []);

  return (
    <section
      className={styles.cover}
      ref={hero}
      aria-label="Мужская обувь Andriano Cherini"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => {
        const t = e.touches[0]!;
        start.current = [t.clientX, t.clientY];
      }}
      onTouchEnd={(e) => {
        const t = e.changedTouches[0]!;
        const x = start.current[0]! - t.clientX;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(t.clientY - start.current[1]!)) move(Math.sign(x));
      }}
    >
      {covers.map(({ slug, edge }, i) => {
        const product = getProduct(slug)!;
        const src = "/editorial/" + product.name.toLowerCase() + ".png";
        return (
          <div key={slug} className={styles.plate} data-active={index === i} aria-hidden>
            <div className={styles.wash}>
              <Image src={src} fill sizes="320px" alt="" />
            </div>
            {[false, true].map((front) => (
              <div
                key={String(front)}
                className={styles.photo}
                style={front ? { clipPath: "polygon(" + edge + ")", zIndex: 3 } : undefined}
              >
                <Image
                  src={src}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 760px) 160vw, 105vw"
                  alt=""
                  quality={85}
                />
              </div>
            ))}
          </div>
        );
      })}
      <h1 className={styles.masthead}>
        <span>Andriano</span> <span>Cherini</span>
      </h1>
      <p className={styles.origin}>Мужская обувь · С 2014 года</p>
      <TLink
        className={styles.focus}
        data-cursor="Открыть"
        href={"/collection/" + model.slug}
        aria-label={"Открыть " + model.name}
      />
      <div className={styles.rail}>
        <TLink key={index} href={"/collection/" + model.slug} className={styles.caption} aria-live="polite">
          <span>
            {model.name}
            <Arrow angle={-45} />
          </span>
          <small>{model.model.ru}</small>
        </TLink>
        <TLink href="/collection" className={styles.explore}>
          Открыть коллекцию
          <Arrow angle={90} />
        </TLink>
        <div className={styles.controls}>
          <span className={styles.count}>
            0{index + 1}
            <i>
              <b style={{ translate: index * 100 + "%" }} />
            </i>
            03
          </span>
          <button aria-label="Предыдущая модель" onClick={() => move(-1)}>
            <Arrow angle={180} />
          </button>
          <button aria-label="Следующая модель" onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
