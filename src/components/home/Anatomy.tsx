"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { TLink } from "@/components/layout/Transition";
import styles from "../edition.module.scss";

const points = [
  [34, 73],
  [65, 32],
  [46, 60],
  [70, 53],
] as const;

export default function Anatomy() {
  const [active, select] = useState<number | null>(null);
  const { t } = useLocale();
  const { steps } = t.anatomy;
  const current = active === null ? null : steps[active];
  const [x, y] = active === null ? [50, 50] : points[active]!;
  return (
    <section className={styles.study} aria-label="Конструкция дерби Classico">
      <div className={styles.lens}>
        <Image
          fill
          src="/editorial/classico.png"
          quality={85}
          alt="Коричневые дерби Classico"
          sizes="(max-width:960px) 130vw, 83vw"
          style={{
            transform:
              active === null ? "none" : "translate(" + (50 - x) + "%," + (50 - y) + "%) scale(2.05)",
            transformOrigin: x + "% " + y + "%",
          }}
        />
        {points.map(([left, top], i) => (
          <button
            key={i}
            className={styles.point}
            aria-label={steps[i]!.label}
            hidden={active !== null}
            onClick={() => select(i)}
            style={{ left: left + "%", top: top + "%" }}
          >
            0{i + 1}
          </button>
        ))}
      </div>
      {active !== null && (
        <button className={styles.reset} onClick={() => select(null)}>
          − Обзор модели
        </button>
      )}
      <div className={styles.legend}>
        <p className="eyebrow">Конструкция · Classico</p>
        <div aria-live="polite" key={active ?? "all"}>
          <h2>
            {current?.title ?? (
              <>
                Четыре <em>детали</em>
              </>
            )}
          </h2>
          <p>{current?.text ?? "Выберите точку на изображении, чтобы рассмотреть, как устроена пара."}</p>
        </div>
        <ol>
          {steps.map((s, i) => (
            <li key={s.label}>
              <button onClick={() => select(active === i ? null : i)} aria-pressed={active === i}>
                <small>0{i + 1}</small> {s.label} <span>{active === i ? "−" : "+"}</span>
              </button>
            </li>
          ))}
        </ol>
        <TLink className="link-line" href="/collection/classico-moro">
          Фотографии модели ↗
        </TLink>
      </div>
    </section>
  );
}
