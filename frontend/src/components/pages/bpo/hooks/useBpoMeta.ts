import { useEffect } from "react";

/** Sets <title> and meta description for a BPO page and restores them on leave. */
export const useBpoMeta = (title: string, description: string) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const created = !meta;
    const prevDescription = meta?.getAttribute("content") ?? "";

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    const current = meta;
    return () => {
      document.title = prevTitle;
      if (created) current.remove();
      else current.setAttribute("content", prevDescription);
    };
  }, [title, description]);
};
