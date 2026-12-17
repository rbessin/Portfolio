"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** The game only mounts while the dialog is open, so it restarts each time. */
export default function GameDialog({
  label,
  title,
  blurb,
  width = 520,
  fit,
  trigger,
  children,
}: {
  label: string;
  title: ReactNode;
  blurb: ReactNode;
  width?: number;
  fit?: number;
  trigger: (open: () => void) => ReactNode;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);

  useEffect(() => {
    if (isOpen && !dialog.current?.open) dialog.current?.showModal();
  }, [isOpen]);

  return (
    <>
      {trigger(open)}
      <dialog
        ref={dialog}
        onClose={() => setIsOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        style={{
          width: fit
            ? `min(94vw, ${width}px, calc(94vh - ${fit}px))`
            : `min(94vw, ${width}px)`,
        }}
        className="m-auto max-h-[94vh] rounded-md border border-rule bg-paper p-5 text-ink shadow-[0_30px_80px_rgb(0_0_0/0.6)] [scrollbar-color:var(--rule)_transparent] [scrollbar-width:thin] backdrop:bg-[#07090b]/75 md:p-6"
        aria-label={label}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-3xl leading-none font-black tracking-tight text-ink uppercase italic">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {blurb}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="sticker shrink-0 hover:bg-accent hover:text-paper"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        {isOpen && children}
      </dialog>
    </>
  );
}
