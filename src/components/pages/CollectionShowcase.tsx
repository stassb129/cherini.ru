"use client";

import { useRef } from "react";
import { getProduct } from "@/data/products";
import { TLink } from "@/components/layout/Transition";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";
import Image from "next/image";
import styles from "../edition.module.scss";

const series = [
  [
    "classico-nero",
    "Строгая линия",
    "Полированный мысок и матовое зерно кожи. Открытая шнуровка позволяет отрегулировать посадку по подъёму.",
  ],
  [
    "caiman-moro",
    "Рельеф кожи",
    "Закрытая шнуровка делает силуэт оксфордов особенно лаконичным. Свет подчёркивает мраморный рисунок каждой детали.",
  ],
  [
    "apron-blu",
    "Мягкий контур",
    "Выпуклый шов повторяет линию мыска. Патина на мыске и пятке делает цвет кожи глубже.",
  ],
] as const;

export default function CollectionShowcase() {
  const root = useRef<HTMLDivElement>(null);
  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 960px) and (min-height: 670px)", () => {
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      const distance = () => track.scrollWidth - el.clientWidth;
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className={styles.lookbook} aria-label="Три силуэта коллекции">
      <div className={styles.track} data-track>
        {series.map(([slug, mood, description], i) => {
          const p = getProduct(slug)!;
          return (
            <article key={slug} className={styles.look}>
              <div className={styles.lookType}>
                <p className="eyebrow">Коллекция · {mood}</p>
                <h2>{p.name}</h2>
                <em>{p.model.ru}</em>
                <p>{description}</p>
                <TLink
                  href={"/collection/" + slug}
                  className="link-line"
                  onFocus={(e) => {
                    if (!e.currentTarget.matches(":focus-visible") || !root.current) return;
                    const section = root.current;
                    if (section.parentElement?.classList.contains("pin-spacer")) {
                      section.scrollLeft = 0;
                      const offset = section.parentElement!.getBoundingClientRect().top + window.scrollY;
                      window.scrollTo(0, offset + i * section.clientWidth);
                    }
                  }}
                >
                  Рассмотреть модель ↗
                </TLink>
              </div>
              <div className={styles.lookFrame}>
                <Image
                  fill
                  src={p.images[0]!}
                  alt={p.name + " — " + p.colour.ru}
                  sizes="(max-width: 960px) 100vw, 55vw"
                />
              </div>
              <span aria-hidden>0{i + 1}</span>
              <TLink href="/shoes" className={styles.skip}>
                Все модели ↓
              </TLink>
            </article>
          );
        })}
      </div>
    </section>
  );
}
