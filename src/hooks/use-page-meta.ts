import { useEffect } from "react";

const setLink = (rel: string, href: string) => {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
};

// Sets the tab title and icon for one page, and puts the site defaults back on leaving it.
export const usePageMeta = (title: string, icon: string, appleIcon: string) => {
  useEffect(() => {
    document.title = title;
    setLink("icon", icon);
    setLink("apple-touch-icon", appleIcon);
    return () => {
      document.title = "mvalente.pt";
      setLink("icon", "/favicon.ico?v=3");
      setLink("apple-touch-icon", "/apple-touch-icon.png");
    };
  }, [title, icon, appleIcon]);
};
