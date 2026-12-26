"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type AnchorHTMLAttributes,
} from "react";
import { getLenis, lockScroll } from "@/lib/scroll";
import { getProduct } from "@/data/products";
import { articles } from "@/data/journal";
import ProductView from "@/components/pages/ProductView";
import ArticleView from "@/components/pages/ArticleView";

const Navigation = createContext((hash: string) => {});
export function TransitionProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [path, setPath] = useState("");
  const [section, slug] = path.split("/");
  const product = section === "collection" && slug ? getProduct(slug) : null;
  const article = section === "journal" && slug ? articles.find((a) => a.slug === slug) : null;
  function navigate(hash: string) {
    const path = hash.slice(1);
    if (path.includes("/")) {
      const [kind, id] = path.split("/");
      if (
        !id ||
        !(kind === "collection" ? getProduct(id) : kind === "journal" && articles.some((a) => a.slug === id))
      )
        return;
      setPath(path);
      dialog.current?.showModal();
      dialog.current?.scrollTo(0, 0);
      lockScroll(true);
      return;
    }
    dialog.current?.close();
    const target = document.getElementById(path);
    if (!target) return;
    requestAnimationFrame(() => {
      const lenis = getLenis();
      if (lenis) {
        lenis.resize();
        // Long jumps can change upstream layout as images load. Resolve the
        // anchor again once scrolling and the menu transition have finished.
        lenis.scrollTo(target, {
          force: true,
          duration: 1.05,
          onComplete: () => {
            requestAnimationFrame(() => {
              if (location.hash !== hash || Math.abs(target.getBoundingClientRect().top) < 2) return;
              lenis.resize();
              lenis.scrollTo(target, { force: true, immediate: true });
            });
          },
        });
      } else target.scrollIntoView();
    });
  }
  useEffect(() => {
    const sync = () => navigate(location.hash || "#main");
    if (location.hash) sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <Navigation.Provider value={navigate}>
      {children}
      <dialog
        className="reader"
        data-lenis-prevent
        ref={dialog}
        aria-label={product?.name || article?.title.ru || "Подробнее"}
        onClose={() => {
          lockScroll(false);
          setPath("");
          if (location.hash.includes("/")) history.replaceState(null, "", location.pathname);
        }}
      >
        <button className="dismiss" aria-label="Закрыть" onClick={() => dialog.current?.close()}>
          ×
        </button>
        {product && <ProductView key={path} product={product} />}
        {article && <ArticleView key={path} article={article} />}
      </dialog>
    </Navigation.Provider>
  );
}
export function TLink({
  href,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const navigate = useContext(Navigation);
  const hash = "#" + (href.slice(1).split("?")[0] || "main");
  return (
    <a
      {...props}
      href={hash}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        history.replaceState(null, "", hash);
        navigate(hash);
      }}
    />
  );
}
