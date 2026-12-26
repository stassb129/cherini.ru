"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { craftSteps } from "@/data/brand";
import styles from "./edition.module.scss";

const processShots = [
  "/images/atelier/pattern.jpg",
  "/images/atelier/leather-roll.jpg",
  "/images/atelier/cutting.jpg",
  "/machine-stitching.jpg",
  "/upper-crafting.jpg",
  "/sole-attachment.jpg",
  "/andreano_cherini_collection/model_1/color_1/6.webp",
  "/andreano_cherini_collection/model_1/color_1/4.webp",
];

export default function CraftSequence() {
  const [current, setCurrent] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const media = matchMedia("(min-width:960px)");
    const items = Array.from(list.current!.children);
    let pending = 0;
    const measure = () => {
      pending = 0;
      if (!media.matches) return;
      const first = items[0]!.getBoundingClientRect();
      const last = items.at(-1)!.getBoundingClientRect();
      if (first.top > innerHeight || last.bottom < 0) return;
      const center = innerHeight * 0.5;
      const i = items.findIndex((item) => item.getBoundingClientRect().bottom > center);
      setCurrent(i === -1 ? items.length - 1 : i);
    };
    const update = () => {
      if (!pending) pending = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div className={styles.process}>
      <figure aria-hidden>
        {processShots.map((src, i) => (
          <Image src={src} key={src} fill sizes="50vw" data-active={i === current} alt="" />
        ))}
        <span>0{current + 1} / 08</span>
      </figure>
      <ol ref={list}>
        {craftSteps.map((s, i) => (
          <li key={s.n} data-active={i === current}>
            <div>
              <Image src={processShots[i]!} alt={s.title.ru} fill sizes="90vw" />
            </div>
            <small>
              {s.n} &nbsp; / &nbsp; {s.duration.ru}
            </small>
            <h3>{s.title.ru}</h3>
            <p className="t-body">{s.text.ru}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
