"use client";

import Image from "next/image";
import { useState } from "react";
import { timeline, values } from "@/data/brand";
import Reveal from "@/components/motion/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import styles from "../edition.module.scss";

const photos = [
  "/images/atelier/pattern.jpg",
  "/images/italy/urbino.jpg",
  "/andreano_cherini_collection/model_1/color_1/6.webp",
  "/cherini-outsole-workshop.webp",
  "/andreano_cherini_collection/model_2/color_2/2.webp",
  "/editorial/apron.png",
];
export default function HeritageView() {
  const [index, setIndex] = useState(1);
  const entry = timeline[index]!;
  return (
    <>
      <section className={styles.archive} aria-label="Хроника марки">
        <div className={styles.archiveHead}>
          <p className="eyebrow">Хроника марки</p>
          <div className={styles.years}>
            {timeline.map((item, i) => (
              <button key={item.year} aria-pressed={i === index} onClick={() => setIndex(i)}>
                {item.year}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.archiveBody}>
          <div key={index} className={styles.archivePhoto}>
            <Image fill sizes="(max-width: 760px) 95vw, 52vw" alt={entry.title.ru} src={photos[index]!} />
          </div>
          <div aria-live="polite" className={styles.event} key={entry.year}>
            <span>{entry.year}</span>
            <h2>{entry.title.ru}</h2>
            <p>{entry.text.ru}</p>
            <button onClick={() => setIndex((index + 1) % timeline.length)}>
              {index === timeline.length - 1 ? "К началу" : "Следующая глава"} <b>⟶</b>
            </button>
          </div>
        </div>
      </section>
      <section className="container section">
        <SectionHead eyebrow="Принципы" title={"Что отличает\n*Andriano Cherini*"} />
        <Reveal className={styles.principles} stagger={0.12}>
          {values.map((v, i) => (
            <article key={v.title.ru}>
              <i>0{i + 1}</i>
              <h3 className="t-h3">{v.title.ru}</h3>
              <p className="t-body">{v.text.ru}</p>
            </article>
          ))}
        </Reveal>
      </section>
    </>
  );
}
