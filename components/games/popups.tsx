"use client";
import type { ReactNode } from "react";
import { hobbies } from "@/content/hobbies";
import AdderCircuit from "./AdderCircuit";
import GameDialog from "./GameDialog";
import { games, type GameId } from ".";

type Trigger = (open: () => void) => ReactNode;

export function HobbyGame({ id, trigger }: { id: GameId; trigger: Trigger }) {
  const h = hobbies.find((x) => x.game === id)!;
  const { Component, width, fit } = games[id];
  return (
    <GameDialog
      label={`${h.label} mini-game`}
      title={h.title}
      blurb={h.blurb}
      width={width}
      fit={fit}
      trigger={trigger}
    >
      <Component />
    </GameDialog>
  );
}

export function AdderPopup({ trigger }: { trigger: Trigger }) {
  return (
    <GameDialog
      label="Signal Relay mini-game"
      title="A tiny Signal Relay"
      blurb="A 2-bit adder built from seven gates. Flip the bits of A and B, then package the gates into chips."
      width={880}
      trigger={trigger}
    >
      <AdderCircuit />
    </GameDialog>
  );
}
