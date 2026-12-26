import type { Loc } from "@/i18n/dictionaries";

export type Chapter = {
  year: string;
  title: Loc;
  text: Loc;
  image: string;
  caption: Loc;
};

export const chapters: Chapter[] = [
  {
    year: "2014",
    title: { en: "The start", ru: "Начало" },
    text: {
      en: "Andriano Cherini founds a small brand in the Marche. The aim: classic men's shoes with a clear form and real comfort inside.",
      ru: "Андриано Черини основывает небольшой бренд в Марке. Цель — классические мужские туфли с ясной формой и настоящим комфортом внутри.",
    },
    image: "/images/atelier/master.jpg",
    caption: { en: "Fermo, 2014", ru: "Фермо, 2014" },
  },
  {
    year: "2016",
    title: { en: "The Classico", ru: "Classico" },
    text: {
      en: "A warm cap-toe derby — formal enough for the office, warm enough for winter streets. Open lacing, mixed leather textures, soft lining.",
      ru: "Тёплые дерби с мыском — достаточно строгие для офиса и достаточно тёплые для зимы. Открытая шнуровка, сочетание фактур кожи, мягкая подкладка.",
    },
    image: "/andreano_cherini_collection/model_1/color_1/3.webp",
    caption: { en: "Classico", ru: "Classico" },
  },
  {
    year: "2018",
    title: { en: "ComfortForma", ru: "ComfortForma" },
    text: {
      en: "The last is redesigned and the Ammortizzo heel insert is introduced. A classic shape outside, a softer step inside.",
      ru: "Колодку переработали и добавили вставку Ammortizzo. Снаружи классическая форма, внутри более мягкий шаг.",
    },
    image: "/andreano_cherini_collection/model_1/color_2/3.webp",
    caption: { en: "Ammortizzo heel", ru: "Каблук Ammortizzo" },
  },
  {
    year: "2021",
    title: { en: "Caiman & Apron", ru: "Caiman и Apron" },
    text: {
      en: "The line grows: the Caiman Oxford and the Apron derby join the Classico.",
      ru: "Линия расширяется: к Classico присоединяются оксфорд Caiman и дерби Apron.",
    },
    image: "/andreano_cherini_collection/model_2/color_2/2.webp",
    caption: { en: "Caiman", ru: "Caiman" },
  },
  {
    year: "2026",
    title: { en: "The collection today", ru: "Коллекция сегодня" },
    text: {
      en: "Classico, Caiman and Apron — and room for new lines as they are ready. We keep refining lasts, leather and comfort.",
      ru: "Три силуэта, шесть вариантов отделки. Рядом с чёрными и коричневыми туфлями в коллекции появились тёмно-синие дерби Apron.",
    },
    image: "/andreano_cherini_collection/model_3/color_1/1.webp",
    caption: { en: "Apron, 2026", ru: "Apron, 2026" },
  },
];

export type TimelineEntry = {
  year: string;
  title: Loc;
  text: Loc;
  image?: string;
};

export const timeline: TimelineEntry[] = [
  {
    year: "2012–13",
    title: { en: "The idea", ru: "Идея" },
    text: {
      en: "Working in the footwear industry, Andriano keeps hearing the same thing: the shoes look right, but comfort falters. He starts working on a brand where form and comfort stay together.",
      ru: "В разговорах с покупателями Андриано Черини слышит одну и ту же жалобу. К вечеру в строгих туфлях устают ноги. Так рождается замысел первой пары.",
    },
  },
  {
    year: "2014",
    title: { en: "Founding", ru: "Основание" },
    text: {
      en: "Cherini is founded in the Marche: a small team and a focus on classic shoes with comfort built in.",
      ru: "В городе Фермо, в итальянском регионе Марке, Андриано Черини основывает собственную марку мужской обуви.",
    },
  },
  {
    year: "2016",
    title: { en: "Classico", ru: "Classico" },
    text: {
      en: "The warm cap-toe derby — open lacing, mixed leather textures, soft lining — for the office and winter streets.",
      ru: "Тёплые дерби с мыском — открытая шнуровка, сочетание фактур кожи, мягкая подкладка — для офиса и зимней улицы.",
    },
    image: "/andreano_cherini_collection/model_1/color_2/1.webp",
  },
  {
    year: "2018",
    title: { en: "Comfort technologies", ru: "Технологии комфорта" },
    text: {
      en: "The ComfortForma last and the Ammortizzo heel go into production and become the technical basis of the collection.",
      ru: "Колодка ComfortForma и каблук Ammortizzo идут в производство и становятся технической основой коллекции.",
    },
    image: "/andreano_cherini_collection/model_2/color_2/2.webp",
  },
  {
    year: "2021",
    title: { en: "Caiman & Apron", ru: "Caiman и Apron" },
    text: {
      en: "The Caiman Oxford and the Apron derby join the Classico.",
      ru: "К Classico присоединяются оксфорд Caiman и дерби Apron.",
    },
    image: "/andreano_cherini_collection/model_2/color_2/2.webp",
  },
  {
    year: "2026",
    title: { en: "Today", ru: "Сегодня" },
    text: {
      en: "The current line — Classico, Caiman, Apron — and new collections as they arrive.",
      ru: "В коллекции два вида дерби с открытой шнуровкой и оксфорды с закрытой. Для каждого силуэта подобраны два оттенка кожи.",
    },
    image: "/andreano_cherini_collection/model_3/color_2/1.webp",
  },
];

export const values = [
  {
    title: { en: "One clear idea", ru: "Линия силуэта" },
    text: {
      en: "Classic shoes should look right and feel considered inside. Everything else is secondary.",
      ru: "Узкая линия мыска визуально вытягивает силуэт. Внутри колодка оставляет пальцам место для движения.",
    },
  },
  {
    title: { en: "Comfort inside", ru: "Комфорт внутри" },
    text: {
      en: "ComfortForma, Ammortizzo, warm lining, grippy soles — invisible from the outside, clear when you walk.",
      ru: "Колодка ComfortForma удерживает пятку. Вставка Ammortizzo в каблуке смягчает шаг по камню и асфальту.",
    },
  },
  {
    title: { en: "A focused collection", ru: "Своя деталь" },
    text: {
      en: "A focused line we refine over time — and expand when a new model is ready.",
      ru: "У каждой модели своя деталь: отрезной мысок Classico, рисунок кожи Caiman или рельефный шов Apron.",
    },
  },
];

export type Technology = {
  id: string;
  name: string;
  title: Loc;
  text: Loc;
  stat: Loc;
  statLabel: Loc;
};

export const technologies: Technology[] = [
  {
    id: "ammortizzo",
    name: "Ammortizzo",
    title: { en: "Cushioning", ru: "Амортизация" },
    text: {
      en: "An insert in the heel softens each step and reduces the load on the joints.",
      ru: "Вставка в каблуке смягчает шаг при ходьбе по твёрдой поверхности.",
    },
    stat: { en: "2018", ru: "2018" },
    statLabel: { en: "year introduced", ru: "год внедрения" },
  },
  {
    id: "comfortforma",
    name: "ComfortForma",
    title: { en: "Comfortable last", ru: "Удобная колодка" },
    text: {
      en: "Room for the toes and a secure heel — a formal silhouette with an everyday fit.",
      ru: "Свободно пальцам, плотно в пятке — строгий силуэт с повседневной посадкой.",
    },
    stat: { en: "2018", ru: "2018" },
    statLabel: { en: "year introduced", ru: "год внедрения" },
  },
  {
    id: "lining",
    name: "Pelliccia",
    title: { en: "Fur lining", ru: "Меховая подкладка" },
    text: {
      en: "A soft, warm lining that keeps feet comfortable in the cold months.",
      ru: "Мягкая тёплая подкладка, в которой комфортно в холодное время года.",
    },
    stat: { en: "Warm", ru: "Тепло" },
    statLabel: { en: "inside", ru: "внутри" },
  },
  {
    id: "grip",
    name: "Thermo-Grip",
    title: { en: "Treaded sole", ru: "Протекторная подошва" },
    text: {
      en: "A rubber and TPE sole that grips on wet and cold surfaces.",
      ru: "Подошва из резины и ТЭП, которая держит на мокрой и холодной поверхности.",
    },
    stat: { en: "All", ru: "Все" },
    statLabel: { en: "seasons", ru: "сезоны" },
  },
  {
    id: "fit",
    name: "Tenuta",
    title: { en: "Secure fit", ru: "Надёжная посадка" },
    text: {
      en: "A firm heel counter and balanced lacing keep the foot steady as you walk.",
      ru: "Плотный задник и продуманная шнуровка держат стопу устойчиво в ходьбе.",
    },
    stat: { en: "Secure", ru: "Плотно" },
    statLabel: { en: "stable fit", ru: "устойчивая посадка" },
  },
  {
    id: "leather",
    name: "Pelle",
    title: { en: "Leather insole", ru: "Кожаная стелька" },
    text: {
      en: "A leather insole that breathes and adapts to the foot over time.",
      ru: "Кожаная стелька дышит и со временем принимает форму стопы.",
    },
    stat: { en: "100%", ru: "100%" },
    statLabel: { en: "leather", ru: "кожа" },
  },
];

export type CraftStep = {
  n: string;
  title: Loc;
  text: Loc;
  image: string;
  duration: Loc;
};

export const craftSteps: CraftStep[] = [
  {
    n: "01",
    title: { en: "Last & pattern", ru: "Колодка и лекала" },
    text: {
      en: "Every model starts with a last. Patterns are cut along the grain of the leather.",
      ru: "Каждая модель начинается с колодки. Лекала раскладывают по направлению волокон кожи.",
    },
    image: "/images/atelier/pattern.jpg",
    duration: { en: "Design", ru: "Дизайн" },
  },
  {
    n: "02",
    title: { en: "Leather", ru: "Кожа" },
    text: {
      en: "Leather is selected for density and finish.",
      ru: "Для мыска подбирают плотную гладкую кожу, которая хорошо держит форму. Для боковых деталей важны гибкость и ровный рисунок зерна.",
    },
    image: "/images/atelier/leather-roll.jpg",
    duration: { en: "Selection", ru: "Отбор" },
  },
  {
    n: "03",
    title: { en: "Cutting", ru: "Раскрой" },
    text: {
      en: "The upper parts are cut and prepared for stitching — clean edges, even pieces.",
      ru: "По лекалам вырезают детали верха и подкладки. На соседних деталях сверяют направление волокон и длину срезов.",
    },
    image: "/images/atelier/cutting.jpg",
    duration: { en: "Cutting", ru: "Раскрой" },
  },
  {
    n: "04",
    title: { en: "Stitching", ru: "Сборка верха" },
    text: {
      en: "The pieces are stitched into the upper with dense, even seams.",
      ru: "Сначала соединяют детали верха и обрабатывают края. От положения швов зависит, как кожа будет сгибаться при ходьбе.",
    },
    image: "/machine-stitching.jpg",
    duration: { en: "Stitching", ru: "Строчка" },
  },
  {
    n: "05",
    title: { en: "Lasting", ru: "Затяжка" },
    text: {
      en: "The upper is pulled over the last so the leather takes its shape, then left to rest before soling.",
      ru: "Верх затягивают на колодку, чтобы кожа приняла форму, и дают ей отлежаться перед прикреплением подошвы.",
    },
    image: "/andreano_cherini_collection/model_2/color_1/3.webp",
    duration: { en: "Rest", ru: "Выдержка" },
  },
  {
    n: "06",
    title: { en: "Sole & heel", ru: "Подошва и каблук" },
    text: {
      en: "The sole and heel are attached, with the Ammortizzo insert inside the heel.",
      ru: "В зависимости от модели подошву приклеивают, прошивают или сочетают оба метода. В каблук помещают амортизирующую вставку Ammortizzo.",
    },
    image: "/outsoles.jpg",
    duration: { en: "Build", ru: "Сборка" },
  },
  {
    n: "07",
    title: { en: "Finishing", ru: "Отделка" },
    text: {
      en: "Edges, polishing and a final check.",
      ru: "Края подошвы выравнивают, а гладкие участки кожи полируют. Свет на мыске помогает увидеть малейшие неровности.",
    },
    image: "/images/atelier/knife.jpg",
    duration: { en: "Finish", ru: "Отделка" },
  },
  {
    n: "08",
    title: { en: "Packing", ru: "Упаковка" },
    text: {
      en: "Each pair is inspected and packed.",
      ru: "Сверяют размер, оттенок кожи и маркировку обеих туфель. Затем пару укладывают в коробку для хранения и перевозки.",
    },
    image: "/andreano_cherini_collection/model_1/color_1/4.webp",
    duration: { en: "Packing", ru: "Упаковка" },
  },
];

export const leathers = [
  {
    name: { en: "Smooth leather", ru: "Гладкая кожа" },
    origin: { en: "Polished finish", ru: "Полированная отделка" },
    text: {
      en: "Dense leather for polished toes and clean formal lines.",
      ru: "Плотная кожа для полированных мысков и строгих линий.",
    },
    image: "/andreano_cherini_collection/model_1/color_1/2.webp",
  },
  {
    name: { en: "Textured leather", ru: "Фактурная кожа" },
    origin: { en: "Grain and marble", ru: "Зернистая и мраморная" },
    text: {
      en: "Grain on the Classico; marble grain on the Caiman — finishes described on each model.",
      ru: "У Classico мелкое зерно оттеняет блеск мыска. У Caiman мраморный рисунок проходит по всей поверхности кожи.",
    },
    image: "/andreano_cherini_collection/model_2/color_2/1.webp",
  },
  {
    name: { en: "Fur lining", ru: "Меховая подкладка" },
    origin: { en: "The collection", ru: "Холодный сезон" },
    text: {
      en: "A soft, warm lining for the cold months.",
      ru: "Мягкая тёплая подкладка для холодного времени года.",
    },
    image: "/images/product/fermo-lining.jpg",
  },
  {
    name: { en: "Rubber & TPE", ru: "Резина и ТЭП" },
    origin: { en: "Sole", ru: "Подошва" },
    text: {
      en: "A durable sole with good grip on wet streets.",
      ru: "Износостойкая подошва с хорошим сцеплением на мокрой улице.",
    },
    image: "/andreano_cherini_collection/model_2/color_1/5.webp",
  },
];
