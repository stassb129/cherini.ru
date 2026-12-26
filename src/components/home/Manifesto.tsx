"use client";

import ParallaxImage from "@/components/motion/ParallaxImage";
import Reveal from "@/components/motion/Reveal";
import SplitText from "@/components/motion/SplitText";
import { TLink } from "@/components/layout/Transition";
import styles from "../edition.module.scss";

export default function Manifesto() {
  return (
    <section className={styles.letter}>
      <div>
        <Reveal>
          <p className="eyebrow">Марке, Италия · С 2014 года</p>
        </Reveal>
        <SplitText text={"Классика\n*в движении*"} className={styles.headline} />
        <Reveal className={styles.note}>
          <p className="t-lead">Утром — к строгому костюму. Вечером — ещё несколько кварталов пешком.</p>
          <p className="t-body">
            Такую пару задумал Андриано Черини. После нескольких лет работы в обувной индустрии он основал
            собственную марку в Фермо, между Апеннинами и Адриатикой. И начал с вопроса о том, как сохранить
            тонкую линию мужских туфель и дать стопе больше свободы.
          </p>
          <TLink href="/heritage" className="link-line">
            История марки ↓
          </TLink>
        </Reveal>
      </div>
      <figure>
        <ParallaxImage
          className={styles.portrait}
          src="/editorial/steps.png"
          alt="Коричневые дерби Classico с шерстяным пальто"
          fit="contain"
          speed={0}
          revealFrom="right"
        />
        <figcaption>
          Дерби Classico <i /> Тёмно-коричневая кожа
        </figcaption>
      </figure>
    </section>
  );
}
