"use client";
import Hero from "@/components/home/Hero/Hero";
import Manifesto from "@/components/home/Manifesto";

import Signature from "@/components/home/Signature";
import Anatomy from "@/components/home/Anatomy";
import Numbers from "@/components/home/Numbers";
import AtelierMosaic from "@/components/home/AtelierMosaic";
import Quote from "@/components/home/Quote";
import Collection from "@/components/pages/CollectionView";
import Heritage from "@/components/pages/HeritageView";
import Atelier from "@/components/pages/AtelierView";
import Journal from "@/components/pages/JournalView";
import Production from "@/components/Production";
import { useLocale } from "@/i18n/LocaleProvider";

export default function Home() {
  const { t } = useLocale();
  return (
    <>
      <Hero />
      <Manifesto />
      <div id="heritage">
        <Heritage />
      </div>
      <div id="collection">
        <Collection />
      </div>
      <Signature />
      <Anatomy />
      <Numbers />
      <div id="atelier">
        <AtelierMosaic />
        <Atelier />
      </div>
      <div id="production">
        <Production />
      </div>
      <div id="journal">
        <Journal />
      </div>
      <Quote text={t.quote.text} by="Andriano Cherini" role={t.quote.role} />
    </>
  );
}
