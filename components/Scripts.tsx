"use client";

import { useEffect } from "react";

export default function Scripts() {
  useEffect(() => {
    require("aos").init({ duration: 600 });
  }, []);

  useEffect(() => {
    const scrollTop = document.getElementById("scrollTop");
    if (!scrollTop) return;
    const onScroll = () => {
      if (window.scrollY > 300) scrollTop.classList.add("show");
      else scrollTop.classList.remove("show");
    };
    const onClick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    window.addEventListener("scroll", onScroll);
    scrollTop.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      scrollTop.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
