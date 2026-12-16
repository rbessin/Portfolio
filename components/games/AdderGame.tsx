"use client";
import GameDialog from "@/components/ui/GameDialog";
import AdderCircuit from "./AdderCircuit";

/** The Signal Relay project's "Play the mini-game" button and its pop-up. */
export default function AdderGame() {
  return (
    <GameDialog
      label="Signal Relay mini-game"
      title={
        <>
          A tiny <em className="text-accent">Signal Relay</em>
        </>
      }
      blurb={
        <>
          A <b>2-bit adder</b> built from seven gates. Flip the bits of <b>A</b>{" "}
          and <b>B</b> and it does the maths, then <b>package into chips</b> to
          fold the gates into a half adder and a full adder, the same
          abstraction Signal Relay is built around.
        </>
      }
      width={880}
      trigger={(open) => (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className="sticker bg-sun text-[#17150f] transition hover:-rotate-2"
        >
          ▶ Play the mini-game
        </button>
      )}
    >
      <AdderCircuit />
    </GameDialog>
  );
}
