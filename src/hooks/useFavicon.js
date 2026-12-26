import { useEffect } from "react";

export default function useFavicon(href) {
  useEffect(() => {
    const link = document.querySelector('link[rel="icon"]');
    if (!link || !href) return;

    const original = link.getAttribute("href");
    link.setAttribute("href", href);

    return () => link.setAttribute("href", original);
  }, [href]);
}
