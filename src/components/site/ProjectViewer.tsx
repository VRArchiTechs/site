import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Frame, Project } from "@/content/portfolio";
import { label, wrap } from "./Sections";

function Lightbox({
  items,
  start,
  onClose,
}: {
  items: Frame[];
  start: number;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(start);
  const [zoom, setZoom] = useState(false);
  const image = items[index]!;
  function step(delta: number) {
    setZoom(false);
    setIndex((i) => (i + delta + items.length) % items.length);
  }
  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  useEffect(() => {
    const el = area.current!;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoom, index]);
  return (
    <dialog
      ref={dialog}
      aria-label="Full screen gallery"
      onCancel={onClose}
      onKeyDown={(e) => {
        if (!zoom && e.key === "ArrowRight") step(1);
        if (!zoom && e.key === "ArrowLeft") step(-1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-espresso text-bone backdrop:bg-espresso"
    >
      <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto]">
        <div className="flex items-center justify-between gap-2 px-4 py-3 md:px-10 compact-landscape:py-0">
          <span className={label}>
            {image.kind} · {index + 1}/{items.length}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex touch-manipulation items-center gap-2 p-3"
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? <ZoomOut /> : <ZoomIn />}
              {zoom ? "Fit" : "Zoom"}
            </button>
            <button type="button" className="p-3" onClick={onClose} aria-label="Close gallery">
              <X />
            </button>
          </div>
        </div>
        <div
          className={"overflow-auto overscroll-contain " + (zoom ? "" : "touch-pinch-zoom")}
          ref={area}
          tabIndex={0}
          onTouchStart={(e) => {
            const point = e.touches[0]!;
            touch.current = e.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(e) => {
            if (zoom || touch.current === null) return;
            const end = e.changedTouches[0]!;
            const dx = touch.current.x - end.clientX;
            const dy = touch.current.y - end.clientY;
            if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) step(dx > 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          <button
            type="button"
            aria-label={zoom ? "Fit image" : "Enlarge image"}
            className={
              "block " + (zoom ? "h-[200%] w-[200%] min-h-[900px] min-w-[1200px]" : "size-full")
            }
            onClick={() => setZoom(!zoom)}
          >
            <img
              key={image.src}
              src={image.src}
              alt={image.caption}
              className={
                "size-full object-contain " + (zoom ? "cursor-zoom-out" : "cursor-zoom-in")
              }
            />
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-4 md:px-10 compact-landscape:py-0">
          {items.length > 1 && (
            <button
              type="button"
              aria-label="Previous image"
              className="p-3"
              onClick={() => step(-1)}
            >
              <ArrowLeft />
            </button>
          )}
          <p className="mx-auto text-center text-sm md:text-base">{image.caption}</p>
          {items.length > 1 && (
            <button type="button" aria-label="Next image" className="p-3" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function ProjectViewer({ project }: { project: Project }) {
  const [filter, setFilter] = useState("All");
  const [start, setStart] = useState<number | null>(null);
  const frames = project.images;
  const tabs = [...new Set(frames.map((i) => i.kind))];
  const items = filter === "All" ? frames : frames.filter((i) => i.kind === filter);
  return (
    <section aria-label="Project gallery" className={wrap + " border-t py-14 md:py-20"}>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl tracking-tight md:text-4xl">Project gallery</h2>
        {tabs.length > 1 && (
          <div className="flex flex-wrap gap-x-5">
            {["All", ...tabs].map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={filter === t}
                onClick={() => setFilter(t)}
                className={
                  "border-b py-3 text-sm " +
                  (filter === t
                    ? "border-forest font-bold"
                    : "border-transparent hover:border-current")
                }
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
        {items.map((frame, i) => (
          <button
            key={frame.src}
            className="group self-start text-left"
            type="button"
            onClick={() => setStart(i)}
          >
            <span className="block overflow-hidden bg-linen">
              <img
                alt={frame.caption}
                loading="lazy"
                decoding="async"
                src={frame.src}
                className={
                  "w-full object-contain transition-transform duration-500 " +
                  (project.category === "Visualisation" ? "aspect-[3/4]" : "aspect-[4/3]")
                }
              />
            </span>
            <span className="mt-3 flex items-start justify-between gap-5 text-base">
              {frame.caption}
              <Expand size={18} className="mt-1 shrink-0" />
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">{frame.kind}</span>
          </button>
        ))}
      </div>
      {start !== null && <Lightbox items={items} start={start} onClose={() => setStart(null)} />}
    </section>
  );
}
