// Turun tier otomatis + sampler FPS. Disalin dari repo game (src/render/quality.ts) waktu VO dipisah;
// sengaja diduplikasi (kecil) biar repo VO nggak bergantung ke kode game.
import type { Tier } from './quality';

const ORDER: readonly Tier[] = ['high', 'mid', 'low'];

/** Cuma turun: < 35 -> low, < 45 -> satu tingkat di bawah. Nggak pernah naik sendiri. */
export function nextTier(current: Tier, avgFps: number): Tier {
  if (avgFps < 35) return 'low';
  if (avgFps < 45) return ORDER[Math.min(ORDER.length - 1, ORDER.indexOf(current) + 1)];
  return current;
}

/** Rata-rata FPS setelah windowSec detik terkumpul (null sebelum itu). */
export function createFpsSampler(windowSec = 3) {
  let t = 0;
  let frames = 0;
  return {
    add(dt: number) {
      if (dt <= 0) return;
      t += dt;
      frames++;
    },
    avg(): number | null {
      return t >= windowSec - 1e-9 ? frames / t : null;
    },
    reset() {
      t = 0;
      frames = 0;
    },
  };
}
