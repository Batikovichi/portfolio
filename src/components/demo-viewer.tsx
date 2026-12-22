"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export type ViewerDemo = { id: string; url: string; name: string; image: string; wa: string };

/*
 * Opens a demo site on top of the page, so that nobody has to leave and find the way back.
 * Any link with data-demo="<id>" opens here; without JavaScript, or with Ctrl, it stays an ordinary link.
 */
export function DemoViewer({ demos, labels }: { demos: ViewerDemo[]; labels: { want: string; next: string; close: string; tab: string } }) {
  const box = useRef<HTMLDialogElement>(null);
  const [id, setId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const index = demos.findIndex((d) => d.id === id);
  const demo = demos[index];

  useEffect(() => {
    const dialog = box.current;
    if (!dialog) return;
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[data-demo]");
      const next = link?.getAttribute("data-demo");
      if (!next) return;
      e.preventDefault();
      setReady(false);
      setId(next);
      if (!dialog.open) {
        dialog.showModal();
        document.documentElement.style.overflow = "hidden";
        // The phone's Back button closes the site instead of leaving the page.
        history.pushState({ demo: true }, "", location.href);
      }
    };
    const shut = () => {
      document.documentElement.style.overflow = "";
      setId(null);
      if (history.state?.demo) history.back();
    };
    const back = () => {
      if (dialog.open) dialog.close();
    };
    document.addEventListener("click", click);
    dialog.addEventListener("close", shut);
    addEventListener("popstate", back);
    return () => {
      document.removeEventListener("click", click);
      dialog.removeEventListener("close", shut);
      removeEventListener("popstate", back);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <dialog ref={box} className="viewer" aria-label={demo?.name}>
      {demo && (
        <>
          <div className="viewer-bar">
            <p>
              <b>{demo.name}</b>
              <a href={demo.url} target="_blank" rel="noopener noreferrer" title={labels.tab}>
                {demo.url.replace("https://", "")}
              </a>
            </p>
            <button
              type="button"
              className="viewer-next"
              onClick={() => {
                setReady(false);
                setId(demos[(index + 1) % demos.length].id);
              }}
            >
              {labels.next}
            </button>
            <a className="wa" href={demo.wa} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18} /> {labels.want}
            </a>
            <button type="button" className="viewer-close" onClick={() => box.current?.close()} aria-label={labels.close} />
          </div>
          <div className={`viewer-page${ready ? " is-ready" : ""}`} style={{ backgroundImage: `url(${demo.image})` }}>
            <iframe key={demo.id} src={demo.url} title={demo.name} onLoad={() => setReady(true)} allow="fullscreen" />
          </div>
        </>
      )}
    </dialog>
  );
}
