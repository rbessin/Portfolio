"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A pop-up that holds a mini-game. Renders whatever `trigger` returns (call
 * `open` from it), plus the dialog. The game only mounts while the dialog is
 * open, so it starts fresh each time and nothing runs in the background.
 */
export default function GameDialog({
  label,
  title,
  blurb,
  width = 520,
  fit,
  trigger,
  children,
}: {
  /** Accessible name of the dialog. */
  label: string;
  title: ReactNode;
  blurb: ReactNode;
  width?: number;
  /**
   * For games built around a square board: the height of everything that
   * isn't the board. The dialog narrows on short screens so it never scrolls.
   */
  fit?: number;
  trigger: (open: () => void) => ReactNode;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);

  // Show the native modal once the game is mounted.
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
        className="m-auto max-h-[94vh] [scrollbar-color:var(--rule)_transparent] [scrollbar-width:thin] rounded-[1.25rem] border-[1.5px] border-ink bg-paper p-5 text-ink shadow-[7px_7px_0_var(--ink)] backdrop:bg-[#17150f]/50 backdrop:backdrop-blur-sm md:p-6"
        aria-label={label}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-4xl leading-none text-ink">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {blurb}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="sticker shrink-0 bg-paper hover:bg-accent hover:text-paper"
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
