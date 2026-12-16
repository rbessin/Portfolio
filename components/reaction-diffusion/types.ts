/** A pointer or rain drop: uv position (y up) and radius in uv units. */
export type Brush = [x: number, y: number, r: number];

/**
 * A simulation backend. The GPU engine (WebGL2) is used when available, the
 * CPU engine otherwise; ReactionField drives either through this interface.
 */
export interface Engine {
  /** Load a W×H field; `data` is RGBA with A in R and B in G, rows bottom-up. */
  setup(W: number, H: number, data: Float32Array): void;
  /** Advance n steps; brushes[i] is applied during step i. */
  step(n: number, brushes: Brush[], feed: number, kill: number): void;
  draw(color: [number, number, number], alpha: number): void;
  dispose(): void;
}
