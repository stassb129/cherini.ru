"use client";

import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { TLink } from "@/components/layout/Transition";
import { articles } from "@/data/journal";
import styles from "../edition.module.scss";

const covers = [
  "/images/atelier/master.jpg",
  "/cherini-lining-workshop.webp",
  "/andreano_cherini_collection/model_1/color_1/6.webp",
];

export default function JournalView() {
  return (
    <section className={"section container " + styles.journal}>
      <div className={styles.journalHead}>
        <p className="eyebrow">Заметки марки</p>
        <SplitText className={styles.headline} text="Журнал *Cherini*" />
      </div>
      <div className={styles.stories}>
        {articles.map((article, i) => (
          <Reveal key={article.slug} as="article">
            <TLink data-cursor="Читать" href={"/journal/" + article.slug}>
              <div>
                <Image fill sizes="(max-width:760px) 95vw,50vw" src={covers[i] ?? article.cover} alt="" />
              </div>
              <span>
                {article.category.ru} · {article.date.ru}
              </span>
              <h3>
                {article.title.ru} <i>↗</i>
              </h3>
              <p className="t-body">{article.excerpt.ru}</p>
            </TLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
