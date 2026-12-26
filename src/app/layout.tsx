import SmoothScroll from "@/components/layout/SmoothScroll";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import CustomCursor from "@/components/layout/CustomCursor";
import { TransitionProvider } from "@/components/layout/Transition";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { ThemeProvider } from "@/i18n/ThemeProvider";
import "./fonts.css";
import "./globals.scss";
import "./style.scss";
export const metadata = {
  title: "Andriano Cherini — Классическая мужская обувь",
  description: "История марки из Фермо, коллекция дерби и оксфордов, технологии и производство в Стамбуле.",
};
const themeBoot = `(function(){try{var t=localStorage.getItem("ac-theme");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light");}catch(e){document.documentElement.setAttribute("data-theme","light");}document.documentElement.classList.add("js");})();`;

export default function Layout({ children }: { children: React.ReactNode }) {
  const locale = "ru";
  return (
    <html lang={locale} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <SmoothScroll />
        <ThemeProvider>
          <LocaleProvider locale={locale}>
            <TransitionProvider>
              <Header />
              <main id="main">{children}</main>
              <Footer />
            </TransitionProvider>
            <CustomCursor />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
