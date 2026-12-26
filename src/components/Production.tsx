"use client";
import { productionContent } from "@/data/production-content";
import SectionHead from "./ui/SectionHead";
import Accordion from "./ui/Accordion";
import Reveal from "./motion/Reveal";
import PageHero from "./ui/PageHero";
import Image from "next/image";

const c = productionContent.ru;
const materials = ["upper-crafting", "cherini-lining-workshop", "cherini-outsole-workshop"];
const panels = [
  { tag: "Конструкция", title: "Как крепят\n*подошву*", image: "sole-attachment", items: c.methods },
  { tag: "Ассортимент производства", title: "От оксфордов\n*до сапог*", image: "workbench", items: c.ranges },
];
export default function Production() {
  return (
    <>
      <PageHero
        eyebrow="Производство · Турция"
        title={"Мастерство\n*Стамбула*"}
        intro="Осенне-зимнюю обувь Andriano Cherini для взрослых выпускает по франшизе турецкое предприятие MAKRO AYAKKABI İMALAT."
        image="/istanbul.jpg"
        meta={["Стамбул", "Зейтинбурну", "Серийное производство"]}
      />
      <section className="section container">
        <SectionHead
          eyebrow="Материалы"
          title={"Три части\n*одной пары*"}
          intro="При разработке модели вместе выбирают кожу верха, внутреннюю отделку и материал подошвы. От их толщины и гибкости зависит, как обувь держит форму и сгибается при ходьбе."
        />
        <div className="parts">
          {c.cards.map((name, i) => (
            <Reveal key={name} as="article">
              <div className="detailPhoto">
                <Image
                  fill
                  sizes="(max-width:760px) 92vw, 30vw"
                  src={"/" + materials[i] + ".webp"}
                  alt={name}
                />
              </div>
              <h3 className="t-h3">{name}</h3>
              <p className="t-body">{c.cardText[i]}</p>
            </Reveal>
          ))}
        </div>
      </section>
      {panels.map(({ tag, title, image, items }) => (
        <section key={tag} className="factory">
          <div className="detailPhoto">
            <Image fill sizes="(max-width:760px) 100vw, 50vw" src={"/" + image + ".jpg"} alt="" />
          </div>
          <div>
            <SectionHead eyebrow={tag} title={title} />
            <Accordion
              defaultOpen={0}
              items={items.map(([title, content]) => ({ title: title!, content }))}
            />
          </div>
        </section>
      ))}
      <section className="section container">
        <SectionHead
          eyebrow="Серийное изготовление"
          title={"От образца\n*к серии*"}
          intro="По лекалам одной модели раскраивают детали для всей серии. Для каждого размера сохраняют заданное сочетание материалов, порядок сборки и способ крепления подошвы."
        />
        <Reveal className="evidence">
          {c.evidence.map(([title], i) => (
            <article key={title}>
              <p className="eyebrow">0{i + 1}</p>
              <h3 className="t-h3">{title}</h3>
              <p className="t-body">
                {
                  [
                    "Толщину подкладки учитывают ещё при работе над колодкой. Мех занимает больше места, чем тонкая кожа, и меняет посадку.",
                    "В классических туфлях важна тонкая линия подошвы. В зимних ботинках к ней добавляется выраженный протектор.",
                    "После отделки левую и правую полупары сравнивают по оттенку и форме, проверяют маркировку и упаковывают вместе.",
                  ][i]
                }
              </p>
            </article>
          ))}
        </Reveal>
      </section>
      <section className="section light">
        <div className="container faq">
          <div>
            <SectionHead eyebrow={c.faqTag} title="О производстве" />
            <address>
              MAKRO AYAKKABI İMALAT
              <br />
              Турция, Стамбул, Зейтинбурну
              <br />
              Çırpıcı Mahallesi, Karanfil Sokak, 12/A
            </address>
          </div>
          <Accordion items={c.faqs.map(([title, content]) => ({ title: title!, content }))} />
        </div>
      </section>
    </>
  );
}
